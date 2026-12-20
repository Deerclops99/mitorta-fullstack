export interface EnvBindings {
    DB: D1Database;
    MEDIA_BUCKET: R2Bucket;
}

interface CloudflareContextLike {
    env?: Partial<EnvBindings>;
}

type GetCloudflareContextFn = (options?: {
    async?: boolean;
}) => Promise<CloudflareContextLike>;

async function resolveCloudflareEnv(): Promise<Partial<EnvBindings>> {
    const globalWithSymbol = globalThis as typeof globalThis & {
        [key: symbol]: CloudflareContextLike | undefined;
    };

    const cloudflareSymbol = Symbol.for("__cloudflare-context__");
    if (globalWithSymbol[cloudflareSymbol]?.env) {
        return globalWithSymbol[cloudflareSymbol].env;
    }

    try {
        const moduleName = "@opennextjs/cloudflare";
        const openNextModule = (await import(
      /* webpackIgnore: true */ moduleName
        )) as { getCloudflareContext?: GetCloudflareContextFn };

        if (typeof openNextModule.getCloudflareContext === "function") {
            const ctx = await openNextModule.getCloudflareContext({ async: true });
            if (ctx?.env) {
                return ctx.env;
            }
        }
    } catch {
        // En desarrollo local sin cuenta ni paquete instalado todavía.
    }

    return {};
}

export async function getDb(): Promise<D1Database> {
    const env = await resolveCloudflareEnv();
    if (!env.DB) {
        throw new Error("Binding D1 'DB' no está configurado en el entorno.");
    }
    return env.DB;
}

export async function getMediaBucket(): Promise<R2Bucket> {
    const env = await resolveCloudflareEnv();
    if (!env.MEDIA_BUCKET) {
        throw new Error("Binding R2 'MEDIA_BUCKET' no está configurado en el entorno.");
    }
    return env.MEDIA_BUCKET;
}