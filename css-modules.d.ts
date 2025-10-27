// Allow importing plain CSS files (global styles) in TypeScript.
declare module '*.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
