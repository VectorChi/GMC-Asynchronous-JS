// Task 01: Iterating with Async/Await
async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(value);
  }
}

// Task 02 & 03: Awaiting a Call with Error Handling
function fakeApiCall(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error: Unable to reach the server."));
      } else {
        resolve({ id: 1, name: "John Doe", email: "john@example.com" });
      }
    }, 1000);
  });
}

async function awaitCall(shouldFail = false) {
  try {
    const data = await fakeApiCall(shouldFail);
    console.log("Fetched data:", data);
  } catch (error) {
    console.error("Something went wrong while fetching data. Please try again later.");
  }
}

// --- Run the tasks ---
async function main() {
  console.log("=== Task 01: Iterating with delay ===");
  await iterateWithAsyncAwait(["apple", "banana", "cherry", "date"]);

  console.log("\n=== Task 02: Awaiting a successful API call ===");
  await awaitCall();

  console.log("\n=== Task 03: Handling a failed API call ===");
  await awaitCall(true);
}

main();
