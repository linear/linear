// Node 24.24.0: node --experimental-test-module-mocks --test uploadFileToLinear.test.mjs
import assert from "node:assert/strict";
import { mock, test } from "node:test";

const assetUrl = "https://example.com/file";
class LinearClient {
  async fileUpload() {
    return { success: true, uploadFile: { uploadUrl: "https://example.com/upload", assetUrl, headers: [] } };
  }
}

const multer = () => ({ single: () => (req, res, next) => next() });
multer.memoryStorage = () => ({});
const upload = mock.fn();

mock.module("@linear/sdk", { exports: { LinearClient } });
mock.module("multer", { exports: { default: multer } });
mock.module("node-fetch", { exports: { default: upload, Headers } });

const { default: handler } = await import("./pages/api/uploadFileToLinear.ts");

for (const status of [201, 204, 413, 500, "offline"]) {
  test(`storage PUT: ${status}`, async () => {
    upload.mock.mockImplementation(async () => {
      if (status === "offline") throw new Error("offline");
      return new Response(null, { status });
    });

    const req = { file: { mimetype: "text/plain", originalname: "file.txt", size: 1, buffer: Buffer.from("x") } };
    const res = {
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
      },
    };

    await handler(req, res);

    if (status === 201 || status === 204) {
      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, { url: assetUrl });
    } else {
      assert.equal(res.statusCode, 500);
      assert.ok(res.body.error);
      assert.equal(res.body.url, undefined);
    }
  });
}
