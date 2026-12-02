import searchIcon from "../../../public/search.svg"
import loveIcon from "../../../public/love icon.svg"
import cartIcon from "../../../public/ant-design_shopping-cart-outlined.svg"

// Labels live in messages/*.json under Header.links / Header.icons
export const headerLinks = [
  { id: 0, key: "home", href: "/" },
  { id: 1, key: "shop", href: "/shop" },
  { id: 2, key: "about", href: "/about" },
  { id: 3, key: "contact", href: "/contact" },
] as const

export const headerIcons = [
  { id: 1, srcImg: searchIcon, key: "search", path: "/shop" },
  { id: 2, srcImg: loveIcon, key: "favorite", path: "/favorite" },
  { id: 3, srcImg: cartIcon, key: "cart", path: "/cart" },
] as const
