import SwaggerParser from "@apidevtools/swagger-parser";
import axios from "axios";
import Handlebars from "handlebars";
import { readFile, writeFile } from "node:fs/promises";
import https from "node:https";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateFile, mapOpenApiEndpoints } from "typed-openapi";

const directory = dirname(fileURLToPath(import.meta.url));
const source = process.argv[2] || resolve(directory, "swagger.json");

export async function generate(source: string, outputDirectory = directory) {
    console.log(`Loading OpenAPI spec from: ${source}`);

    let document: unknown;
    if (/^https?:\/\//i.test(source)) {
        const url = new URL(source);
        const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
        const response = await axios.get(source, {
            httpsAgent: local ? new https.Agent({ rejectUnauthorized: false }) : undefined,
            maxRedirects: local ? 0 : undefined,
        });
        document = response.data;
    } else {
        document = JSON.parse(await readFile(source, "utf8"));
    }

    const bundled = await SwaggerParser.bundle(document as Parameters<typeof SwaggerParser.bundle>[0]);
    if (!("openapi" in bundled) || !bundled.openapi.startsWith("3.")) {
        throw new Error("An OpenAPI 3 document is required");
    }

    const context = mapOpenApiEndpoints(bundled as Parameters<typeof mapOpenApiEndpoints>[0], {
        includeDeprecatedEndpoints: true,
    });
    const aliases = new Set<string>();
    const endpoints = context.endpointList.map(endpoint => {
        const alias = endpoint.operation.operationId || endpoint.meta.alias;
        if (alias === "instance" || aliases.has(alias)) {
            throw new Error(`Duplicate or reserved endpoint alias: ${alias}`);
        }
        aliases.add(alias);
        return {
            alias: JSON.stringify(alias),
            method: JSON.stringify(endpoint.method),
            path: JSON.stringify(endpoint.path),
            hasNoContent: Boolean(endpoint.operation.responses?.["204"]),
            tag: endpoint.operation.tags?.[0] === undefined
                ? undefined
                : JSON.stringify(endpoint.operation.tags[0]),
        };
    });
    const schemas = context.refs.getOrderedSchemas()
        .filter(([, info]) => info.kind === "schemas" && info.name)
        .map(([, info]) => ({ name: info.normalized }));

    let generated = generateFile({
        ...context,
        runtime: "zod",
        validateSide: "output",
        schemaNaming: "always-name",
        includeDeprecated: ["endpoints", "schemas", "properties"],
    });
    // Keep Zod's previous strip-unknown and offset datetime behavior.
    generated = "/* eslint-disable @typescript-eslint/no-empty-object-type */\n" + generated
        .replaceAll("z.strictObject(", "z.object(")
        .replaceAll("z.iso.datetime()", "z.iso.datetime({ offset: true })");
    // typed-openapi emits a parameter property, which erasableSyntaxOnly rejects.
    const constructor = "  constructor(\n    public fetcher: Fetcher,";
    if (!generated.includes(constructor)) {
        throw new Error("Unexpected typed-openapi ApiClient constructor");
    }
    generated = generated.replace(constructor, "  fetcher: Fetcher;\n\n  constructor(\n    fetcher: Fetcher,")
        .replace("    if (options?.validate !== undefined)", "    this.fetcher = fetcher;\n    if (options?.validate !== undefined)");
    const template = Handlebars.compile(await readFile(resolve(directory, "template.hbs"), "utf8"), {
        noEscape: true,
    });
    const client = template({ endpoints, schemas });
    await writeFile(resolve(outputDirectory, "generated.ts"), generated);
    await writeFile(resolve(outputDirectory, "client.ts"), client);
    console.log("OpenAPI client generated successfully");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    generate(source).catch(error => {
        console.error("Error generating client:", error);
        process.exitCode = 1;
    });
}
