# element-hider
This is a chromium extension used to block specific elements on specific websites. It is an updated version that allows adding/removing settings through the policy option in Google Workspace.

## How It Works
This extension looks for a *urlList* and *elementQueries* array in the policy settings in Google Workspace. These settings are written in JSON. If the current URL matches something in the *urlList* array, a content script is ran. This script uses the document.querySelectorAll function to pull every HTML element that matches the corrisponding item in the *elementQueries* array. It may be good to read up on CSS selectors to understand what to search for: https://www.w3schools.com/cssref/css_selectors.php

There is also the "allUrlsQuery" property which will be ran on every website. This is a simple string value and not an array.

## Examples
Here are some example policy settings.

### Hide In-Game Chat on Chess.com
This will hide the in-game chat box on Chess.com.
```
{
 	"urlList": {
		"Value": [
			"https://www.chess.com/*"
		]
	},
	"elementQueries": {
		"Value": [
			"div[class='resizable-chat-area-content']"
		]
	}
}
```

### Hide AI Overview on Google Search Results
As of posting this, this hides the Google AI Overview on search results.
```
{
	"urlList": {
		"Value": [
			"https://www.google.com/search*"
		]
	},
	"elementQueries": {
		"Value": [
			"div[id='Odp5De']"
		]
	}
}
```

### Multiple Queries
There are times where you will want to hide many elements using multiple queries. I figured I should give an example to show how that's possible. This hides any div element that has the id or class containing the word 'chat'.
```
{
	"urlList": {
		"Value": [
			"https://www.chess.com/*"
		]
	},
	"elementQueries": {
		"Value": [
			"div[class*='chat'], div[id*='chat']"
		]
	}
}
```

*Note: Keep in mind the *elementQueries* array still only has one string.*

### Putting It All Together
Here is what it would look like to combine the last two examples. Be sure the arrays are organized correctly so the script knows what URL corrisponds to each query.
```
{
	"urlList": {
		"Value": [
			"https://www.google.com/search*",
			"https://www.chess.com/*"
		]
	},
	"elementQueries": {
		"Value": [
			"div[id='Odp5De']",
			"div[class*='chat'], div[id*='chat']"
		]
	}
}
```

### All URLs Query
Here is an example of using the allUrlsQuery property.
```
{
	"allUrlsQuery": {
		"Value": "div[class*='eagler']"
	}
}
```

### Hard Block Query
The Hard Block Query property is similiar to the All URLs Query. The difference is that when the extension finds an element matching the Hard Block Query, the entire website is blocked. This is mainly used to prevent proxy sites that use the same HTML code. You would need to find a unique element that proxy sites share, but do your best to ensure the query won't trigger false positives. Here is an example of blocking an element that pulls data from cdn.jsdelivr.net (a common site meant for sharing open-source code)
```
{
	"hardBlockQuery": {
		"Value": [
			"script[src*='cdn.jsdelivr.net']"
		]
	}
}
```

#### Hard Block Query Bypass
If there ever is a false positive, you can use the Hard Block Bypass URLs property to list URLs where you don't want the query to run. Here is an example:
```
{
	"hardBlockBypassUrls": {
		"Value": [
			"mygreatlearning.com"
		]
	}
}
```

## Update Log

- 1.0: First release! Yay!
- 2.0: Added the ability to run a query on all websites using the "allUrlsQuery" property.
	- 2.1: Fixed an issue where the All URLs script was initiating the observer before the HTML document was initiated.
	- 2.2: Added the Hard Block Query and Bypass URLs properties.
	- 2.3: Added the formFiller code to autofill a Google Form the students can fill out to request a bypass for the Hard Block code. Also added a rickroll for no reason.