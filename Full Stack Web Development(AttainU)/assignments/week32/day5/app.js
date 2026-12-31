/* JSON Patching

Apply Json Patch Request body should contain a JSON object and a JSON patch object (http://jsonpatch.com/). Apply the json patch to the json object, and return the resulting json object.
*/

const express = require("express")
const app = express()
const jsonpatch = require("jsonpatch")
const port = process.env.PORT || 9900

app.get("/",(req,res) => {
  res.status(200).send("healthcheck OK")
})

app.get("/jsonpatch",(rew,res) => {
  const document = {
    baz:"some",
    foo:"bar"
  }
  
  const patch = [
    { "op": "replace", "path": "/baz", "value": "boo" },
    { "op": "add", "path": "/hello", "value": ["world"] },
    { "op": "remove", "path": "/foo" }
  ]
  
  patcheddoc = jsonpatch.apply_patch(document,patch)
  res.status(200).send(patcheddoc)
})


app.listen(port,(err) => {
  console.log(`Server is running on port ${port}`)
})

