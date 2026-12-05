function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  console.log('Before:', new Date().toLocaleTimeString());

  await delay(2000);

  console.log('After:', new Date().toLocaleTimeString());
}

main().catch(console.error);