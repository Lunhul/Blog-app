import { useEffect, useState } from "react";

const uri = "http://localhost:3000/articles";

function Post({ data }) {
  return (
    <div>
      <h2>{data.title}</h2>
      {/*FIXME: Server should be responsible for fileId to its uri translation*/}
      <img
        src={`http://localhost:3000/files/${data.imageId}.jpg`}
        alt={data.imageId}
      />
      <h6>{data.perex}</h6>
      <div>{data.lastUpdatedAt}</div>
    </div>
  );
}

export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");

    if (!token) {
      throw new Error("How did you get there?");
    }

    const headers = new Headers({ "content-type": "application/json" });

    headers.append("authorization", `Bearer ${token}`);

    fetch(uri, {
      headers,
      method: "GET",
    })
      .then((res) => res.json())
      // TODO: pagination
      .then((allPosts) => setPosts((prev) => prev.concat(allPosts)));
  }, []);

  return (
    <div>
      {posts.map((item) => (
        <Post key={item.id} data={item} />
      ))}
    </div>
  );
}
