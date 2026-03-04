self.addEventListener("install", function(e){
  e.waitUntil("notes-cache".then(function(cache){
    return cache.addAll(["index.html"]);
  })
);
});