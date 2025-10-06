/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * Using Math.round() will give a non-uniform distribution.
 */
export function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Sleep function is an asynchronous utility that pauses execution for a specified number of milliseconds. It returns a Promise that resolves after the delay.
 * @Parameter
 * ms (number): The number of milliseconds to wait. Defaults to 1000 (1 second) if not provided.
 */
export function sleep(ms: number = 1000) {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(ms);
    }, Math.abs(ms))
  );
}


export function copyText(text: string) {
  try {
    const handler = (event: any) => {
      event.clipboardData.setData('text/plain', text);
      event.preventDefault();
      document.removeEventListener('copy', handler, true);
    };

    document.addEventListener('copy', handler, true);
    document.execCommand('copy');
    return true;
  } catch (err) {
    return false;
  }
}