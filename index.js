const express = require('express')
require('dotenv').config()

const app = express()

const port = 3000

const githubData = {
login: "AishwaryBDev",
id: 177257593,
node_id: "U_kgDOCpC8eQ",
avatar_url: "https://avatars.githubusercontent.com/u/177257593?v=4",
gravatar_id: "",
url: "https://api.github.com/users/AishwaryBDev",
html_url: "https://github.com/AishwaryBDev",
followers_url: "https://api.github.com/users/AishwaryBDev/followers",
following_url: "https://api.github.com/users/AishwaryBDev/following{/other_user}",
gists_url: "https://api.github.com/users/AishwaryBDev/gists{/gist_id}",
starred_url: "https://api.github.com/users/AishwaryBDev/starred{/owner}{/repo}",
subscriptions_url: "https://api.github.com/users/AishwaryBDev/subscriptions",
organizations_url: "https://api.github.com/users/AishwaryBDev/orgs",
repos_url: "https://api.github.com/users/AishwaryBDev/repos",
events_url: "https://api.github.com/users/AishwaryBDev/events{/privacy}",
received_events_url: "https://api.github.com/users/AishwaryBDev/received_events",
type: "User",
user_view_type: "public",
site_admin: false,
name: "Aishwary Bagde",
company: null,
blog: "",
location: null,
email: null,
hireable: null,
bio: "D",
twitter_username: null,
public_repos: 2,
public_gists: 0,
followers: 0,
following: 1,
created_at: "2024-08-01T17:47:27Z",
updated_at: "2026-04-14T07:52:45Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send("aishwary.bagde")
});

app.get('/login',(req,res)=>{
    res.send('<h1>Hi Please login to the Application<h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>Chai Aur Code<h2>')
})

app.get('/github',(req,res)=>{
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
