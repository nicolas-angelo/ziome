import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { cn } from "@zonos/ui/lib/utils";

function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="max-w-full overflow-x-auto">
      <table
        {...props}
        className={cn(
          "w-full border-collapse text-left [&_td]:border-0 [&_td]:border-b [&_td]:border-solid [&_td]:border-border [&_td]:px-4 [&_td]:py-3 [&_th]:border-0 [&_th]:border-b [&_th]:border-solid [&_th]:border-border [&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-foreground",
          className,
        )}
      />
    </div>
  );
}
function CodeBlock({ className, ...props }: ComponentProps<"pre">) {
  return (
    <pre
      {...props}
      className={cn(
        "max-w-full overflow-x-auto rounded-[14px] border border-solid border-border bg-background p-5 leading-[1.7] [&_code]:bg-transparent [&_code]:p-0",
        className,
      )}
    />
  );
}
export const mdxComponents: MDXComponents = { table: Table, pre: CodeBlock };
export function ContentBody({ children }: ComponentProps<"div">) {
  return (
    <div className="text-base/[1.95] wrap-anywhere text-muted-foreground [&>*+*]:mt-6 [&_:is(h2,h3,h4,h5,h6)]:mt-[42px] [&_:is(h2,h3,h4,h5,h6)]:mb-5 [&_:is(h2,h3,h4,h5,h6)]:text-foreground [&_:is(h2,h3,h4,h5,h6)]:font-[450] [&_:is(h2,h3,h4,h5,h6)]:leading-[1.3] [&_:is(h2,h3,h4,h5,h6)]:tracking-[-0.6px] [&_:is(h2,h3)]:font-medium [&_h2]:text-[30px] [&_h3]:text-[25px] [&_a]:text-primary [&_a]:underline-offset-4 [&_ul]:pl-6 [&_ol]:pl-6 [&_blockquote]:mx-0 [&_blockquote]:border-0 [&_blockquote]:border-l-2 [&_blockquote]:border-solid [&_blockquote]:border-ring [&_blockquote]:pl-5 [&_blockquote]:text-foreground [&_code]:rounded-[5px] [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-[3px] [&_code]:font-mono [&_code]:text-[0.85em] [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-solid [&_hr]:border-border [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[14px]">
      {children}
    </div>
  );
}
