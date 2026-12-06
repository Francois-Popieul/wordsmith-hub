import assert from "node:assert/strict";
import { afterEach, test, mock } from "node:test";
import axios, { AxiosError, AxiosHeaders, type AxiosAdapter, type InternalAxiosRequestConfig } from "axios";
import { configureSession } from "../src/infrastructure/openApi/authSession";
import { createApiClient } from "../src/infrastructure/openApi/client";

afterEach(() => mock.restoreAll());

test("generated login and refresh clients accept empty 204 responses", async () => {
    const client = createApiClient("https://api.example.test");
    client.instance.defaults.adapter = async config => ({
        config, status: 204, statusText: "No Content", headers: {}, data: ""
    });
    assert.equal(await client.LoginUserEndpoint(), undefined);
    assert.equal(await client.RefreshAccessTokenEndpoint(), undefined);
});

function unauthorized(config: InternalAxiosRequestConfig): AxiosError {
    return new AxiosError("Unauthorized", "ERR_BAD_REQUEST", config, undefined, {
        config, status: 401, statusText: "Unauthorized", headers: {}, data: null
    });
}

test("concurrent unauthorized requests share a refresh and retry", async () => {
    let finishRefresh: (() => void) | undefined;
    let refreshCalls = 0;
    mock.method(axios, "post", () => {
        refreshCalls++;
        return new Promise<void>(resolve => { finishRefresh = resolve; });
    });
    const adapter: AxiosAdapter = async config => {
        if (!("_authRetried" in config)) throw unauthorized(config);
        return { config, status: 200, statusText: "OK", headers: {}, data: "ok" };
    };
    const first = axios.create({ adapter });
    const second = axios.create({ adapter });
    configureSession(first, "https://api.example.test");
    configureSession(second, "https://api.example.test");
    const requests = Promise.all([first.get("/one"), second.get("/two")]);
    await new Promise(resolve => setTimeout(resolve, 0));
    assert.equal(refreshCalls, 1);
    assert.ok(finishRefresh);
    finishRefresh();
    assert.deepEqual((await requests).map(response => response.status), [200, 200]);
});

test("network failure without request configuration propagates", async () => {
    const client = axios.create({ adapter: async () => { throw new AxiosError("Network error"); } });
    configureSession(client, "https://api.example.test");
    await assert.rejects(client.get("/one"), /Network error/);
});

test("refresh server errors propagate without a redirect", async () => {
    const refreshError = new AxiosError("Server error", "ERR_BAD_RESPONSE");
    mock.method(axios, "post", async () => { throw refreshError; });
    const client = axios.create({ adapter: async config => { throw unauthorized(config); } });
    configureSession(client, "https://api.example.test");
    await assert.rejects(client.get("/one"), error => error === refreshError);
});

test("unauthorized refresh redirects to login", async () => {
    let destination: string | undefined;
    const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
    Object.defineProperty(globalThis, "window", {
        configurable: true,
        value: { location: { assign: (url: string) => { destination = url; } } }
    });
    try {
        const refreshError = unauthorized({ headers: new AxiosHeaders() });
        mock.method(axios, "post", async () => { throw refreshError; });
        const client = axios.create({ adapter: async config => { throw unauthorized(config); } });
        configureSession(client, "https://api.example.test");
        await assert.rejects(client.get("/one"), error => error === refreshError);
        assert.equal(destination, "/login");
    } finally {
        if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
        else Reflect.deleteProperty(globalThis, "window");
    }
});

test("a retried request is not refreshed again", async () => {
    const refresh = mock.method(axios, "post", async () => undefined);
    const client = axios.create({ adapter: async config => { throw unauthorized(config); } });
    configureSession(client, "https://api.example.test");
    await assert.rejects(client.get("/one"));
    assert.equal(refresh.mock.callCount(), 1);
});
