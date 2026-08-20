import type { Block, TemplateDefinition } from "@/lib/blocks";
import { mergeTheme, type DeepPartial, type TemplateTheme } from "@/lib/theme";
import { ThemeProvider } from "@/components/theme-provider";

import { Navbar } from "@/components/blocks/navbar";
import { Hero } from "@/components/blocks/hero";
import { Products, Menu, Services, Pricing, Schedule, Events } from "@/components/blocks/catalog";
import { Marquee, Features, Stats, Testimonials, Content, Cta } from "@/components/blocks/marketing";
import { Faq } from "@/components/blocks/faq";
import { Gallery } from "@/components/blocks/gallery";
import { Footer } from "@/components/blocks/footer";
import { CartProvider } from "@/components/commerce/cart-context";
import { CartDrawer } from "@/components/commerce/cart-drawer";
import { ProductDetail } from "@/components/commerce/product-detail";

function RenderBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "navbar":
      return <Navbar block={block} />;
    case "hero":
      return <Hero block={block} />;
    case "marquee":
      return <Marquee block={block} />;
    case "features":
      return <Features block={block} />;
    case "products":
      return <Products block={block} />;
    case "menu":
      return <Menu block={block} />;
    case "services":
      return <Services block={block} />;
    case "pricing":
      return <Pricing block={block} />;
    case "schedule":
      return <Schedule block={block} />;
    case "events":
      return <Events block={block} />;
    case "gallery":
      return <Gallery block={block} />;
    case "testimonials":
      return <Testimonials block={block} />;
    case "stats":
      return <Stats block={block} />;
    case "content":
      return <Content block={block} />;
    case "faq":
      return <Faq block={block} />;
    case "cta":
      return <Cta block={block} />;
    case "footer":
      return <Footer block={block} />;
    default:
      return null;
  }
}

/**
 * Renders a full template. Customization entry points:
 *  - `themeOverride`  : deep-partial theme overrides (colors/fonts/radius)
 *  - `blocks`         : pass a modified block array to add/remove/reorder sections
 * Everything is themed via CSS variables scoped to this template's wrapper.
 */
export function TemplateRenderer({
  template,
  themeOverride,
  blocks,
  className,
}: {
  template: TemplateDefinition;
  themeOverride?: DeepPartial<TemplateTheme>;
  blocks?: Block[];
  className?: string;
}) {
  const theme = mergeTheme(template.theme, themeOverride);
  const content = blocks ?? template.blocks;
  return (
    <ThemeProvider theme={theme} className={className}>
      <CartProvider>
        {content.map((block, i) => (
          <RenderBlock key={`${block.type}-${i}`} block={block} />
        ))}
        {/* Giỏ hàng + chi tiết sản phẩm (chỉ tác dụng với template có sản phẩm) */}
        <CartDrawer />
        <ProductDetail />
      </CartProvider>
    </ThemeProvider>
  );
}
