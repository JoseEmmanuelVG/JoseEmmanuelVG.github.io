import type { Heading, Root } from "mdast";
import type { Node } from "unist";
import type { Plugin } from "unified";

export type ProjectHeading = {
  depth: number;
  id: string;
  title: string;
};

type ParentNode = Node & { children: Node[] };
type HeadingData = NonNullable<Heading["data"]> & {
  hProperties?: Record<string, unknown>;
};

function hasChildren(node: Node): node is ParentNode {
  return "children" in node && Array.isArray(node.children);
}

function isHeading(node: Node): node is Heading {
  return node.type === "heading";
}

function headingText(node: Node): string {
  if ("value" in node && typeof node.value === "string") return node.value;
  if (!hasChildren(node)) return "";
  return node.children.map(headingText).join("");
}

function headingSlug(value: string) {
  return (
    value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("en")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

export function createProjectHeadingPlugin(
  headings: ProjectHeading[],
): Plugin<[], Root> {
  return function projectHeadingPlugin() {
    const slugCounts = new Map<string, number>();

    function visit(node: Node) {
      if (isHeading(node) && node.depth >= 2 && node.depth <= 4) {
        const title = headingText(node).trim();
        if (title) {
          const baseSlug = headingSlug(title);
          const occurrence = (slugCounts.get(baseSlug) ?? 0) + 1;
          slugCounts.set(baseSlug, occurrence);
          const id = occurrence === 1 ? baseSlug : `${baseSlug}-${occurrence}`;
          const data = (node.data ?? {}) as HeadingData;
          node.data = {
            ...data,
            hProperties: { ...data.hProperties, id },
          };
          headings.push({ depth: node.depth, id, title });
        }
      }

      if (hasChildren(node)) node.children.forEach(visit);
    }

    return (tree) => visit(tree);
  };
}
