import assert from "node:assert/strict";
import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { AxiosError, type AxiosAdapter } from "axios";
import { generate } from "../src/infrastructure/openApi/generate";

test("generated aliases use Axios and validate responses", async () => {
    const temporaryRoot = resolve("node_modules", ".tmp");
    await mkdir(temporaryRoot, { recursive: true });
    const directory = await mkdtemp(resolve(temporaryRoot, "openapi-test-"));
    try {
        const document = {
            openapi: "3.0.0",
            info: { title: "Test", version: "1" },
            paths: {
                "/things/{id}": {
                    get: {
                        operationId: "GetThingEndpoint",
                        tags: ["things"],
                        parameters: [
                            { name: "id", in: "path", required: true, schema: { type: "string" } },
                            { name: "search", in: "query", schema: { type: "string" } },
                        ],
                        responses: {
                            200: {
                                description: "OK",
                                content: { "application/json": { schema: { $ref: "#/components/schemas/Thing" } } },
                            },
                        },
                    },
                },
                "/things": {
                    post: {
                        operationId: "AddThingEndpoint",
                        requestBody: {
                            content: { "application/json": { schema: { $ref: "#/components/schemas/Thing" } } },
                        },
                        responses: { 204: { description: "No content" } },
                    },
                },
            },
            components: {
                schemas: {
                    Thing: {
                        type: "object",
                        required: ["name", "created"],
                        properties: {
                            name: { type: "string" },
                            created: { type: "string", format: "date-time" },
                        },
                    },
                },
            },
        };
        const spec = resolve(directory, "swagger.json");
        await writeFile(spec, JSON.stringify(document));
        await copyFile(resolve("src/infrastructure/openApi/authSession.ts"), resolve(directory, "authSession.ts"));
        await generate(spec, directory);
        const { createApiClient, getTagByAlias, schemas } = await import(pathToFileURL(resolve(directory, "client.ts")).href);

        const requests: Parameters<AxiosAdapter>[0][] = [];
        let responseData: unknown = { name: "test", created: "2025-01-01T10:00:00+01:00", extra: true };
        const adapter: AxiosAdapter = async config => {
            requests.push(config);
            return { config, status: config.method === "post" ? 204 : 200, statusText: "OK", headers: {}, data: responseData };
        };
        const client = createApiClient("/api", { axiosConfig: { adapter } });
        const result = await client.GetThingEndpoint(
            { pathParams: { id: "one/two" }, query: { search: "words" } },
            { headers: { "X-Test": "yes" } },
        );
        assert.deepEqual(result, { name: "test", created: "2025-01-01T10:00:00+01:00" });
        assert.equal(requests[0].url, "/things/one%2Ftwo");
        assert.equal(requests[0].baseURL, "/api");
        assert.equal(requests[0].withCredentials, true);
        assert.deepEqual(requests[0].params, { search: "words" });
        assert.equal(requests[0].headers.get("X-Test"), "yes");
        assert.equal(getTagByAlias("GetThingEndpoint"), "things");
        assert.equal(schemas.Thing.safeParse(result).success, true);

        assert.equal(await client.AddThingEndpoint({ body: result }), undefined);
        assert.deepEqual(JSON.parse(requests[1].data), result);
        responseData = { name: 7 };
        await assert.rejects(client.GetThingEndpoint({ pathParams: { id: "bad" } }));
        const error = new AxiosError("Server error", "ERR_BAD_RESPONSE");
        client.instance.defaults.adapter = async () => { throw error; };
        await assert.rejects(client.GetThingEndpoint({ pathParams: { id: "bad" } }), failure => failure === error);
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
});
