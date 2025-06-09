type ItemsMenuType = {
  label: string;
  href: string;
}

type MenuFooterType = {
  head: string;
  items: ItemsMenuType[];
}

export const MenuFooter: MenuFooterType[] = [
  {
    head: "Friend from Thailand",
    items: [
      { label: "Travel to Thailand", href: "/travel-to-thailand" },
      { label: "City", href: "/city" },
      { label: "Find Local", href: "/find-local" },
      { label: "Experience", href: "/experience" },
      { label: "E-Guide", href: "/e-guide" },
      { label: "Articles", href: "/articles" },
      { label: "News Update", href: "/news" },
    ],
  },
  {
    head: "Support",
    items: [
      { label: "Help Center", href: "/help-center" },
      { label: "ศูนย์ช่วยเหลือลูกค้า", href: "/customer-support" },
    ],
  },
  {
    head: "Work with us",
    items: [
      { label: "สมัคร Local", href: "/local" },
      { label: "สมัคร Experience", href: "/experience" },
      { label: "Become part of Grobal", href: "/become-part-of-grobal" },
      { label: "สมัครงานกับเรา", href: "/register" },
    ],
  },
  {
    head: "Company",
    items: [
      { label: "About us", href: "/about-us" },
      { label: "Investors", href: "/investor" },
      { label: "Support and Donation", href: "/support-and-donation" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
]