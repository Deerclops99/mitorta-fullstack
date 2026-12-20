// Tipos mínimos temporales para desarrollo local sin cuenta de Cloudflare.
// Reemplazar / eliminar cuando se genere worker-configuration.d.ts con `wrangler types`.

interface D1Result<T = unknown> {
    results?: T[];
    success: boolean;
    meta?: Record<string, unknown>;
}

interface D1PreparedStatement {
    bind(...values: unknown[]): D1PreparedStatement;
    all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
    first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
    run<T = Record<string, unknown>>(): Promise<D1Result<T>>;
}

interface D1Database {
    prepare(query: string): D1PreparedStatement;
}

interface R2Bucket {
    put(
        key: string,
        value: ArrayBuffer | Uint8Array | ReadableStream | string | null,
        options?: Record<string, unknown>
    ): Promise<unknown>;
    delete(key: string | string[]): Promise<void>;
    get(key: string): Promise<unknown | null>;
}