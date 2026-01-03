import { NextResponse } from "next/server";

// HW Time middle ware

// This function can be marked `async` if using `await` inside
export function proxy(request) {
  const { pathName } = request.nextUrl;
  //   console.log(pathName);
  if (!pathName.startWith("/api/feedback")) {
    return NextResponse.json({
      status: 404,
    });
  }
  return NextResponse.next();
  //   return NextResponse.redirect(new URL("/", request.url));
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: "/api/:path*",
};

// after certain time, I cannot accept any request
//  recover cersion 1 to 2
