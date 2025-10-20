// import React from 'react'

import Link from "next/link";

// export default async function TweetDetail({params}) {
//     const {id} = await params;
//     console
//   return (
//     <div className="bg-pink-600 text-white p-8 text-center">
//         First Tweet
//         <h1>Tweet ID: {id} </h1>
//         </div>
//       )
// }

//     // <div className="bg-pink-600 text-white p-8 text-center">Twitter Page</div>
 

    async function getTweet(id) {
  const res = await fetch(`https://dummyjson.com/posts/${id}`);
  return res.json();
}

export default async function TweetDetail({ params }) {
  const tweet = await getTweet(params.id);

  return (
    <main>
      <h1>{tweet.title}</h1>
      <p>{tweet.body}</p>
      <p>
        👍 {tweet.reactions.likes} | 👎 {tweet.reactions.dislikes}
      </p>
      <p>Tags: {tweet.tags.join(", ")}</p>
      <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
        ← Back to Feed
      </Link>
    </main>
  );
}