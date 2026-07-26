// ============================================================
//  <site-header>  — the shared top bar + header + navigation.
//
//  Use it on any page like:
//      <site-header current="parents"></site-header>
//
//  The optional `current` attribute highlights the matching
//  top-level menu item. Valid values:
//      home | toolkit | practitioners | parents | beyond | about
//
//  Edit the markup ONCE here and every page updates.
// ============================================================
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const current = this.getAttribute('current') || '';

    this.innerHTML = `
  <!-- ===== VERY TOP BAR ===== -->
  <div id="site-menu-container">
    <div id="site-menu">
      <a href="#">About BTSCRP</a>
      <a href="#">BTSCRP WebResources</a>
      <a href="#">Contact</a>
    </div>
  </div>

  <!-- ===== HEADER ===== -->
  <header id="header-container">
    <div id="top-title">
      <span id="title"><span id="trb-title">TRB's</span> COOPERATIVE RESEARCH PROGRAMS</span>
      <div id="acrp-resources">
        <div class="btscrp_wr">BTSCRP WebResources</div>
        <span id="acrp-resources-desc">An electronic product line of TRB's Cooperative Research Programs</span>
      </div>
    </div>
    <div id="project-title">
      <span>A Toolkit for Parent-Teen Supervised Practice Driving</span>
      <div id="project-subtitle">BTS-33 Toolkit</div>
    </div>

    <!-- ===== NAVIGATION ===== -->
    <div id="navigation">
      <button class="menu-toggle" id="menuToggle">Menu</button>
      <nav class="main-navigation" id="mainNav">
        <ul class="primary-menu">

          <li data-nav="home"><a href="index.html">Home</a></li>

          <li data-nav="toolkit"><a href="#">Toolkit Overview</a></li>

          <li data-nav="practitioners"><a href="#">For Practitioners</a></li>

          <li class="has-dropdown" data-nav="parents">
            <span class="top-link">For Parents</span>
            <ul class="sub-menu">

              <li class="has-flyout">
                <span class="sub-link">Practice Variety That Builds Over Time</span>
                <ul class="flyout-menu">
                  <li><a href="practice-principles-overview.html">Practice Principles Overview</a></li>
                  <li><a href="interactiveParentsMatrix.html">Parents' Planning Practice Matrix</a></li>
                  <li><a href="Parent's Practice Planning Matrix - Standalone.pdf" target="_blank">Downloadable Practice Matrix</a></li>
                </ul>
              </li>

              <li class="has-flyout">
                <span class="sub-link">Ideas For Each Drive</span>
                <ul class="flyout-menu">
                  <li><a href="#">Flashcards</a></li>
                  <li><a href="posters.html">Info Sheets</a></li>
                  <li><a href="hazard-detection.html">Hazard Detection</a></li>
                  <li><a href="trusted-resources.html">Links to Trusted Resources</a></li>
                </ul>
              </li>

              <li class="has-flyout">
                <span class="sub-link">Parent Power</span>
                <ul class="flyout-menu">
                  <li><a href="parent-teen-agreement.html">Parent-Teen Learner Period Agreement</a></li>
                  <li><a href="mindful-moments.html">Mindful Moments</a></li>
                  <li><a href="coachs-checklist.html">Coach's Checklist</a></li>
                </ul>
              </li>

            </ul>
          </li>

          <li data-nav="beyond"><a href="beyond-practice-drives.html">Beyond Practice Drives</a></li>

          <li data-nav="about"><a href="#">About This WebResource</a></li>

        </ul>
      </nav>
    </div>
  </header>`;

    // highlight the active top-level menu item
    if (current) {
      const activeItem = this.querySelector('[data-nav="' + current + '"]');
      if (activeItem) activeItem.classList.add('current');
    }

    // ----- menu behaviour (kept here so the header is self-contained) -----
    const toggle = this.querySelector('#menuToggle');
    const nav = this.querySelector('#mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('open');
      });
    }

    // top-level dropdown: tap to open on mobile
    this.querySelectorAll('.has-dropdown > .top-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          link.parentElement.classList.toggle('open');
        }
      });
    });

    // fly-outs are hover-only on desktop; on mobile, tap the label to expand
    this.querySelectorAll('.has-flyout > .sub-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 900) {
          link.parentElement.classList.toggle('open');
        }
      });
    });
  }
}

customElements.define('site-header', SiteHeader);
