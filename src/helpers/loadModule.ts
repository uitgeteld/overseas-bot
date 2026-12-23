export async function loadModule(filePath: string) {
  return import(Bun.pathToFileURL(filePath).href);
}