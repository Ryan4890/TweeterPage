const tweetInput = document.getElementById("tweetInput");
const charCounter = document.getElementById("charCounter");
const tweetButton = document.getElementById("tweetButton");
const tweetFeed = document.getElementById("tweetFeed");

const MAX = 160;

// Track the length of user input live
function validateTweet() {
    const currentLength = tweetInput.value.length;
    const remaining = MAX - currentLength;

    charCounter.textContent = remaining + " char remaining";

    // Disable button if text box is invalid
    if (remaining < 0 || currentLength === 0) {
        tweetButton.disabled = true;
    } else {
        tweetButton.disabled = false;
    }
}

// Allows us to actually post a tweet
function postTweet() {
    const tweetText = tweetInput.value.trim();
    const tweetDiv = document.createElement("div");
    tweetDiv.classList.add("tweet");

    tweetDiv.innerHTML = `
        <div class="profile"></div>
        <div class="tweetRight">
            <div class="tweetHead">
                <span class="userName">Ryan Birge</span>
                <span class="userInfo">@ryan.birge67 · just now</span>
            </div>
            <div class="tweetBody">${tweetText}</div>
            <div class="tweetActions">
                <button>&#128172; 0</button>
                <button>&#8645;</button>
                <button>&#9825; 0</button>
                <button>&#8679;</button>
            </div>
        </div>
    `;

    // Add tweet to top of feed
    tweetFeed.prepend(tweetDiv);

    tweetInput.value = "";
    validateTweet();
}

validateTweet();