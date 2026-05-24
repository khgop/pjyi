addEventListener(
  "fetch",event => {
     let url=new URL(event.request.url);
     url.hostname="nkgfyg-bl0524.hf.space";
     let request=new Request(url,event.request);
     event. respondWith(
       fetch(request)
     )
  }
)
