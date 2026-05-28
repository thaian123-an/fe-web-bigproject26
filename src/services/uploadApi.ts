export function uploadDocument(
  file: File,
  onProgress: (progress: number) => void
): Promise<void> {
  console.log("Mock uploading:", file.name);

  return new Promise((resolve, reject) => {
    let progress = 0;
    const fileName = file.name.toLowerCase();

    const shouldFail =
      fileName.includes("fail") ||
      fileName.includes("error") ||
      fileName.includes("timeout");

    const shouldPause =
      fileName.includes("pause") ||
      fileName.includes("network") ||
      fileName.includes("offline");

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 8;

      if (progress > 100) {
        progress = 100;
      }

      onProgress(progress);

      if (shouldPause && progress >= 60) {
        clearInterval(interval);
        reject(new Error("NETWORK_PAUSED"));
        return;
      }

      if (shouldFail && progress >= 60) {
        clearInterval(interval);
        reject(new Error("Server timeout"));
        return;
      }

      if (progress >= 100) {
        clearInterval(interval);
        resolve();
      }
    }, 350);
  });
}