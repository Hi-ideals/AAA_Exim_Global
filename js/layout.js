// js/layout.js - Common layout renderer for AAA EXIM GLOBAL website

document.addEventListener("DOMContentLoaded", () => {
  const content = window.siteContent;
  const assetPath = window.assetPath || '';
  const currentPath = window.location.pathname;

  // Render Page Title tag and Favicon dynamically
  if (content.meta) {
    // Favicon
    let faviconLink = document.querySelector("link[rel*='icon']");
    if (!faviconLink) {
      faviconLink = document.createElement("link");
      faviconLink.rel = "icon";
      document.head.appendChild(faviconLink);
    }
    faviconLink.href = assetPath + content.meta.favicon;
  }

  // --- HEADER RENDERING ---
  const headerPlaceholder = document.getElementById("header-placeholder");
  if (headerPlaceholder && content) {
    const meta = content.meta;
    const nav = content.navigation;

    // Generate menu HTML
    let menuHtml = '<ul id="menu-header-menu" class="menu">';
    nav.forEach(item => {
      const isDropdown = item.children && item.children.length > 0;
      const itemUrl = item.url === "#" ? "#" : (assetPath + item.url + (item.url ? "index.html" : "index.html"));
      
      // Determine if active
      let isActive = false;
      if (item.url === "" && (currentPath.endsWith("index.html") && !currentPath.includes("who-we-are") && !currentPath.includes("geze") && !currentPath.includes("ceiling-panels") && !currentPath.includes("windows") && !currentPath.includes("doors") && !currentPath.includes("flooring") && !currentPath.includes("air-handlers") && !currentPath.includes("air-equipment") && !currentPath.includes("clean-rooms") && !currentPath.includes("services") && !currentPath.includes("recent-launch") && !currentPath.includes("get-in-touch"))) {
        isActive = true;
      } else if (item.url && currentPath.includes(item.url)) {
        isActive = true;
      }

      menuHtml += `<li class="menu-item ${isDropdown ? 'menu-item-has-children' : ''} ${isActive ? 'current-menu-item' : ''}">`;
      menuHtml += `<a href="${itemUrl}">${item.label}</a>`;
      
      if (isDropdown) {
        menuHtml += '<ul class="sub-menu">';
        item.children.forEach(sub => {
          const subUrl = assetPath + sub.url + "index.html";
          const isSubActive = currentPath.includes(sub.url);
          menuHtml += `<li class="menu-item ${isSubActive ? 'current-menu-item' : ''}"><a href="${subUrl}">${sub.label}</a></li>`;
        });
        menuHtml += '</ul>';
      }
      
      menuHtml += '</li>';
    });
    menuHtml += '</ul>';

    headerPlaceholder.innerHTML = `
      <div class="headerfixed">
        <div class="header-top">
          <div class="container flex justify-between items-center mx-auto">

            <div class="headerinfo font-semibold">
              <a href="tel:${meta.phone.replace(/\s+/g, '')}"><i class="fa fa-phone"></i> ${meta.phone}</a>
              <span>
                <i class="fa fa-envelope"></i> 
                <a href="mailto:${meta.email}">${meta.email}</a>
              </span>
            </div>
          </div>
        </div>
        
        <div class="header bg-white border-b border-gray-100 py-4">
          <div class="container flex justify-between items-center mx-auto">
            <div class="logo">
              <a href="${assetPath}index.html" class="flex flex-col">
                <img src="${assetPath + meta.logo}" alt="AAA EXIM Logo" />
                <span class="tagline">${meta.tagline}</span>
              </a>
            </div>
            
            <div class="header_right flex items-center">
              <div class="toggle lg:hidden">
                <a class="toggleMenu" href="#">Menu</a>
              </div>
              <nav class="sitenav hidden lg:block">
                <div class="menu-header-menu-container">
                  ${menuHtml}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind Mobile menu interactions
    const toggleMenuBtn = headerPlaceholder.querySelector(".toggleMenu");
    const sitenav = headerPlaceholder.querySelector(".sitenav");
    if (toggleMenuBtn && sitenav) {
      toggleMenuBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sitenav.classList.toggle("hidden");
        sitenav.classList.toggle("block");
        sitenav.classList.toggle("open");
      });
    }

    // Handle mobile dropdown menu toggles on click
    const dropdownItems = headerPlaceholder.querySelectorAll(".menu-item-has-children");
    dropdownItems.forEach(item => {
      const link = item.querySelector("a");
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 980) {
          e.preventDefault();
          item.classList.toggle("active-sub");
        }
      });
    });
  }

  // --- FOOTER RENDERING ---
  const footerPlaceholder = document.getElementById("footer-placeholder");
  if (footerPlaceholder && content) {
    const meta = content.meta;
    const nav = content.navigation;
    const home = content.pages.home;

    // Generate navigation menu links for footer
    let navLinksHtml = '<ul class="menu">';
    nav.forEach(item => {
      const itemUrl = item.url === "#" ? "#" : (assetPath + item.url + (item.url ? "index.html" : "index.html"));
      navLinksHtml += `<li><a href="${itemUrl}">${item.label}</a></li>`;
    });
    navLinksHtml += '</ul>';

    // Generate products links for footer
    let prodLinksHtml = '<ul class="menu">';
    if (nav[2] && nav[2].children) {
      nav[2].children.forEach(sub => {
        const subUrl = assetPath + sub.url + "index.html";
        prodLinksHtml += `<li><a href="${subUrl}">${sub.label}</a></li>`;
      });
    }
    prodLinksHtml += '</ul>';

    footerPlaceholder.innerHTML = `
      <div id="footer-wrapper">
        <div class="container mx-auto">
          <!-- Top Contact Info Strip -->
          <div class="ftrcontactinfo flex flex-col md:flex-row justify-between items-center rounded-sm">
            <div class="infocol-3">
              <i class="fa fa-map-o flex items-center justify-center mx-auto"></i>
              <h6>Visit Us</h6>
              <p class="text-sm">AAA EXIM<br>1617, 2nd Floor, Old MIG, BHEL, Lingamally, Hyderabad-502032, india</p>
            </div>
            <div class="infocol-3">
              <i class="fa fa-envelope flex items-center justify-center mx-auto"></i>
              <h6>Email Us</h6>
              <p class="text-sm"><a href="mailto:${meta.email}">${meta.email}</a></p>
            </div>
            <div class="infocol-3 lastcol">
              <i class="fa fa-phone flex items-center justify-center mx-auto"></i>
              <h6>Call Us</h6>
              <p class="text-sm"><a href="tel:${meta.phone.replace(/\s+/g, '')}">${meta.phone}</a></p>
            </div>
          </div>

          <!-- Main Footer Content -->
          <div class="footer grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
            <div class="widget-column-1">
              <h5>AAA EXIM</h5>
              <p class="text-sm leading-relaxed text-gray-300">
                AAA EXIM is an Engineering Company for Clean rooms and HVAC Projects, which is present in the market since 2018 . The company is mainly engaged in setting up of Pharmaceuticals Industries starting from conceptualization, planning, coordination, project management, basic design, detailing, follow up, execution and commissioning of new plants or extensions and remodeling of existing plants . AAA EXIM , is a conglomeration of Engineers and Pharmaceutical Formulation Experts with long track records of handling such projects.
              </p>
            </div>
            <div class="widget-column-2">
              <h5>Navigation</h5>
              <div class="menu-header-menu-container">
                ${navLinksHtml}
              </div>
            </div>
            <div class="widget-column-3">
              <h5>Products</h5>
              <div class="menu-services_menu-container">
                ${prodLinksHtml}
              </div>
            </div>
          </div>
        </div>



        <!-- Copyright Bar -->
        <div class="copyright-wrapper py-4 border-t border-gray-800">
          <div class="container mx-auto flex flex-col md:flex-row justify-between items-center text-xs">
            <div class="copyright-txt copyright2cols">
              ${meta.copyright}
            </div>
            <div class="design-by copyright2cols mt-2 md:mt-0 text-gray-400">
              Designed by <a href="${meta.designedBy.url}" target="_blank" class="hover:text-blue-400 underline">${meta.designedBy.text.replace("Designed by ", "")}</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }
});
