interface ErrorLog {
    id: string;
    description: string;
    source: string;
    timestamp: string;
    stack?: string;
}

const LOG_PATH = "logs/errors.json";

let writeQueue = Promise.resolve();

export async function logError(error: unknown, source: string): Promise<string> {
    const id = crypto.randomUUID();

    const entry: ErrorLog = {
        id,
        description: error instanceof Error ? error.message : String(error),
        source,
        timestamp: new Date().toISOString(),
        ...(error instanceof Error && error.stack
            ? { stack: error.stack }
            : {}),
    };

    const operation = writeQueue.then(async () => {
        await Bun.$`mkdir -p logs`;

        const file = Bun.file(LOG_PATH);

        const errors: ErrorLog[] = file.size
            ? await file.json()
            : [];

        errors.push(entry);

        await Bun.write(LOG_PATH, JSON.stringify(errors, null, 4));
    });

    writeQueue = operation.then(() => { }, () => { });

    try {
        await operation;
    } catch (loggingError) {
        console.error("Failed to write error log:", loggingError);
    }

    return id;
}