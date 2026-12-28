// 1. Asks GitHub for that repo's info
// 2. Checks for a README, a license and old open issues
// 3. According to step 2, prints a score out of 4.

const repoName = process.argv[2];

async function main() {
    if (repoName === undefined) {
        console.log("Usage: node checker.js owner/name");
        return;
    }

    const url = "https://api.github.com/repos/" + repoName;
    let score = 0;

    // Get the repo
    const response = await fetch(url);
    if (!response.ok) {
        console.log("Couldn't get repo. Error " + response.status);
        return;
    }
    const repo = await response.json();

    // Check 1: license
    if (repo.license !== null) {
        score = score + 1;
        console.log("PASS: license");
    } else {
        console.log("FAIL: license");
    }

    // Check 2: README
    const readme = await fetch(url + "/readme");
    if (readme.ok) {
        score = score + 1;
        console.log("PASS: README");
    } else if (readme.status === 404) {
        console.log("FAIL: README");
    } else {
        console.log("Couldn't check README. Error " + readme.status);
        return;
    }

    // Check 3: no issues open for over a year
    const date = new Date();
    date.setFullYear(date.getFullYear() - 1);
    const oneYearAgo = date.toISOString().slice(0, 10);

    const search = "https://api.github.com/search/issues?q=repo:" + repoName +
        "+is:issue+is:open+created:<" + oneYearAgo;
    const issueResponse = await fetch(search);
    if (!issueResponse.ok) {
        console.log("Couldn't check issues. Error " + issueResponse.status);
        return;
    }
    const issues = await issueResponse.json();
    if (issues.total_count === 0) {
        score = score + 1;
        console.log("PASS: no old issues");
    } else {
        console.log("FAIL: old issues");
    }

    // Check 4: description
    if (repo.description !== null) {
        score = score + 1;
        console.log("PASS: description");
    } else {
        console.log("FAIL: description");
    }

    console.log(repo.full_name + " score: " + score + "/4");
}

main();


