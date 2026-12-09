# CSC372FinalProject
Clayton Bittner's CSC372 Final Project

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




### Setup Instructions
    1: Clone the github repo to your local machine
    2: cd into the project folder "cook-book"
    3: run "npm install" to get the dependencies
    4: Create a .env file inside /cook-book. Add the connection to the database, and the oAuth secret, github client id.
    5: Create your database. Mine was in Neon, and I created my table in their SQL editor
    6: run "npm run dev" to run on http://localhost:3000

    Note: This app uses the dummyJSON api to get the quotes in the nav bar, using the endpoint "https://dummyjson.com/quotes/random" The documation for the DummyJSON api can be found on their webpage.

### Active Deployed URL
    https://claytoncommunalcookbook.onrender.com

### Reflection
    ## Design Choices
        I chose Next.js to be my front end and backend framework mostly because it could do it all itself. The naming conventions and automatically handling the routing with the folders just made it all streamlined, which was needed because this was more complex than any assignment we have done this year, I would say it was about as complex as the last two combined, which was prob the whole point

        The database schema in Neon is a table with a serial id, a name, ingredents, and a link to a external website for each recipe. I wanted the whole point of this to be take a look at what you got in the fridge, then look at what recipes you have the stuff for. Quick and simple. I was going to store who added a recipe and when they did, but I thought that was overkill, and kinda complex. And it was kinda creepy knowing the exact second when someone added cookies to the database.
        
    ## Challenges
        Main challenge was just overall this was more complex than anything before. Besides the account authorizing, we had done all this before in other projects, namely Assignemnt 5 and 6, but tieing it all together had alot to keep track of.

        The account authorizing was a issue for me, mostly because we only had one day in class about it, and it was split between local and using github, and we did not have any hands on examples, we just cloned a repo and poked around with it already setup. But once that we setup, making the application check to see if the user is logged in before posting, putting, or deleting was pretty simple.

    ## Learning Outcomes
        What I learned from this project specfically was the account authorizing primarlly. There was some refreshers with the CSS styling and formating but that was mostly it.

        Overall what I learned from this entire course as a whole was alot. This is my 4th year in Computer Science, and while I will most likely have to take a 5th since I was a transfer student, I honestly had no clue how to do anything we did. Zero front end or back end, I did not even know how to start doing something like this. Conceptually the courses just taught things like data structures, which is great, but knowing you can use a Linked List is alot diffrent than actually using one outside the one assignment that the teacher assigned that was just "hey made a linked list".

    ## Future Work/Improvements
        I would like to add a way to search the neon database for recipes. Either by ingredents or by title, I just did not have enough time to do something like that, with all my finals and everything,

        I would also like to add some images, either on the cards or something, I did not really realize until the end that it is kinda bland so I tried to spice it up with the blue and blueviolet and the italizing, but it still could use some style to make it pop

        And lastly, I would like to somehow link a actual food related API to this, I was using random quotes to make it simple to do so I could worry about making my own api and database work, but the quotes are kinda basic. I would keep them, but I would not mind adding some way else. Maybe somehow automatically grabbing the recipe title and searching a database for a image, then using that on the cards without the user having to provide a image? That would be cool. Alot of hoops to jump through to make sure it works and the images are free to use.

