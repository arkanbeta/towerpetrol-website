/*
  Tower Petrol main interactions.
  Handles language switching, mobile menu, WhatsApp link, service rendering, gallery rendering, and scroll reveal animation.
*/

"use strict";

    let currentLang = "ar";

    function getTranslation(lang, key){
      return text?.[lang]?.[key] ?? text?.en?.[key] ?? "";
    }

    function getManagedImagePath(path, fallback){
      const candidate = String(path || "").replace(/^\/+/, "");
      const allowed = candidate.startsWith("assets/cms-media/") || candidate.startsWith("assets/images/");
      if(!allowed || candidate.split("/").includes("..") || candidate.includes(":")) return fallback;
      return candidate;
    }

    function updateWhatsAppLinks(lang){
      const number = String(phone || "").replace(/\D/g, "");
      const message = messages?.[lang] || messages?.en || "Hello Tower Petrol.";
      const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      document.querySelectorAll("#heroWhatsApp,#contactWhatsApp,#floatWhatsApp").forEach(a => a.href = url);
    }

    function formatPhone(number){
      const digits = String(number || "").replace(/\D/g, "");
      const match = digits.match(/^(\d{3})(\d{3})(\d{3})(\d{4})$/);
      return match ? `+${match[1]} ${match[2]} ${match[3]} ${match[4]}` : (digits ? `+${digits}` : "");
    }

    function updateContactInfo(){
      const primary = String(siteSettings.phonePrimary || phone || "").replace(/\D/g, "");
      const secondary = String(siteSettings.phoneSecondary || "").replace(/\D/g, "");
      const email = String(siteSettings.email || "").trim();
      const primaryHref = primary ? `tel:+${primary}` : "#";
      const secondaryHref = secondary ? `tel:+${secondary}` : "#";

      ["heroCallLink", "contactCallLink"].forEach(id => {
        const link = document.getElementById(id);
        if(link) link.href = primaryHref;
      });

      const primaryLink = document.getElementById("contactPhonePrimary");
      if(primaryLink){
        primaryLink.href = primaryHref;
        primaryLink.textContent = formatPhone(primary);
      }

      const secondaryLink = document.getElementById("contactPhoneSecondary");
      const secondaryBreak = document.getElementById("contactPhoneBreak");
      if(secondaryLink){
        secondaryLink.href = secondaryHref;
        secondaryLink.textContent = formatPhone(secondary);
        secondaryLink.hidden = !secondary;
      }
      if(secondaryBreak) secondaryBreak.hidden = !secondary;

      const emailLink = document.getElementById("contactEmailButton");
      if(emailLink) emailLink.href = email ? `mailto:${email}` : "#";
      const emailText = document.getElementById("contactEmailText");
      if(emailText) emailText.textContent = email;

      const schema = document.getElementById("localBusinessSchema");
      if(schema){
        try{
          const data = JSON.parse(schema.textContent);
          if(primary) data.telephone = `+${primary}`;
          if(email) data.email = email;
          schema.textContent = JSON.stringify(data);
        }catch(error){
          console.warn("Could not refresh structured contact data.", error);
        }
      }
    }

    function updateAboutImage(){
      const image = document.getElementById("aboutImage");
      if(!image) return;
      image.src = getManagedImagePath(siteSettings.aboutImage, "assets/images/about-pipeline-water.webp");
      image.alt = getTranslation(currentLang, "about.title") || "Tower Petrol company operations";
    }

    function renderServices(lang){
      const list = document.getElementById("serviceList");
      if(!list) return;
      list.replaceChildren();

      const entries = services?.[lang] || services?.en || [];
      entries.forEach((item,index)=>{
        const article = document.createElement("article");
        article.className = "service-card";
        article.dataset.reveal = "";

        const photo = document.createElement("div");
        photo.className = "service-photo";
        const image = document.createElement("img");
        image.src = getManagedImagePath(item.image || (item.img ? `assets/images/${item.img}` : ""), "assets/images/service-equipment.webp");
        image.alt = String(item.title || "Tower Petrol service");
        image.loading = "lazy";
        photo.append(image);

        const body = document.createElement("div");
        body.className = "service-body";
        const number = document.createElement("div");
        number.className = "service-index";
        number.textContent = String(index + 1).padStart(2, "0");
        const title = document.createElement("h3");
        title.textContent = String(item.title || "");
        const description = document.createElement("p");
        description.textContent = String(item.body || "");
        const tags = document.createElement("div");
        tags.className = "tags";
        (Array.isArray(item.tags) ? item.tags : []).forEach(tag=>{
          const chip = document.createElement("span");
          chip.className = "tag";
          chip.textContent = String(tag);
          tags.append(chip);
        });

        body.append(number,title,description,tags);
        article.append(photo,body);
        list.append(article);
      });
    }

    function renderGallery(lang){
      const grid = document.getElementById("galleryGrid");
      if(!grid) return;
      grid.replaceChildren();

      const entries = gallery?.[lang] || gallery?.en || [];
      entries.forEach(item=>{
        const layout = ["wide", "tall"].includes(item.layout) ? item.layout : (["wide", "tall"].includes(item.cls) ? item.cls : "");
        const figure = document.createElement("figure");
        figure.className = `gallery-item${layout ? ` ${layout}` : ""}`;
        figure.dataset.reveal = "";

        const image = document.createElement("img");
        image.src = getManagedImagePath(item.image || (item.img ? `assets/images/${item.img}` : ""), "assets/images/gallery-rig.webp");
        image.alt = String(item.label || "Tower Petrol project photo");
        image.loading = "lazy";
        const caption = document.createElement("figcaption");
        caption.className = "gallery-label";
        caption.textContent = String(item.label || "");

        figure.append(image,caption);
        grid.append(figure);
      });
    }

    function applyLanguage(lang){
      if(!["ar", "ku", "en"].includes(lang)) lang = "ar";
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
      document.title = lang === "en"
        ? (siteSettings.seoTitle || "Tower Petrol")
        : (lang === "ku" ? "تاوەر پێترۆل" : "تاور بترول");

      document.querySelectorAll("[data-i18n]").forEach(el=>{
        const key = el.getAttribute("data-i18n");
        const value = getTranslation(lang,key);
        if(value !== "") el.textContent = value;
      });
      // Never inject CMS-authored text as HTML. All editable text is rendered as textContent.
      document.querySelectorAll("[data-i18n-html]").forEach(el=>{
        const key = el.getAttribute("data-i18n-html");
        const value = getTranslation(lang,key);
        if(value !== "") el.textContent = value;
      });
      document.querySelectorAll("[data-lang]").forEach(btn=>btn.classList.toggle("active", btn.dataset.lang === lang));

      const description = siteSettings.seoDescription;
      const descriptionMeta = document.querySelector('meta[name="description"]');
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const twitterTitle = document.querySelector('meta[name="twitter:title"]');
      const twitterDescription = document.querySelector('meta[name="twitter:description"]');
      if(descriptionMeta && description) descriptionMeta.content = description;
      if(ogTitle) ogTitle.content = document.title;
      if(ogDescription && description) ogDescription.content = description;
      if(twitterTitle) twitterTitle.content = document.title;
      if(twitterDescription && description) twitterDescription.content = description;

      updateContactInfo();
      updateAboutImage();
      updateWhatsAppLinks(lang);
      renderServices(lang);
      renderGallery(lang);
      updateVideoLanguage(lang);
      initReveal(true);
    }

const menuBtn = document.querySelector(".menu-btn");
const mobilePanel = document.querySelector(".mobile-panel");

let menuOpenedAtY = window.scrollY;
let ignoreScrollUntil = 0;

function isMobileMenuOpen(){
  return mobilePanel && mobilePanel.classList.contains("open");
}

function openMobileMenu(){
  if(!mobilePanel || !menuBtn) return;

  mobilePanel.classList.add("open");
  menuBtn.setAttribute("aria-expanded", "true");

  // Remember where the user was when the menu opened.
  menuOpenedAtY = window.scrollY;

  // Prevent instant close caused by tiny layout/browser scroll events.
  ignoreScrollUntil = Date.now() + 250;
}

function closeMobileMenu(){
  if(!mobilePanel || !menuBtn) return;
  if(!isMobileMenuOpen()) return;

  mobilePanel.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}

function toggleMobileMenu(){
  if(isMobileMenuOpen()){
    closeMobileMenu();
  }else{
    openMobileMenu();
  }
}

// Language buttons
document.querySelectorAll("[data-lang]").forEach((btn)=>{
  btn.addEventListener("click", ()=>{
    applyLanguage(btn.dataset.lang);

    // If language was selected from the mobile menu, close the menu.
    if(btn.closest(".mobile-panel")){
      closeMobileMenu();
    }
  });
});

// Menu button
if(menuBtn && mobilePanel){
  menuBtn.addEventListener("click", (event)=>{
    event.stopPropagation();
    toggleMobileMenu();
  });

  // Close mobile menu when clicking navigation links.
  mobilePanel.querySelectorAll("a").forEach((link)=>{
    link.addEventListener("click", closeMobileMenu);
  });

  // Close menu when the user actually scrolls away from the opening position.
  window.addEventListener("scroll", ()=>{
    if(!isMobileMenuOpen()) return;
    if(Date.now() < ignoreScrollUntil) return;

    const scrollDistance = Math.abs(window.scrollY - menuOpenedAtY);

    if(scrollDistance > 8){
      closeMobileMenu();
    }
  }, { passive:true });

  // Desktop/laptop wheel scroll.
  window.addEventListener("wheel", ()=>{
    if(!isMobileMenuOpen()) return;
    if(Date.now() < ignoreScrollUntil) return;

    closeMobileMenu();
  }, { passive:true });

  // Mobile finger scroll.
  window.addEventListener("touchmove", ()=>{
    if(!isMobileMenuOpen()) return;
    if(Date.now() < ignoreScrollUntil) return;

    closeMobileMenu();
  }, { passive:true });
}

    let revealObserver;
    function initReveal(reconnect=false){
      if(revealObserver && reconnect) revealObserver.disconnect();
      const items = document.querySelectorAll("[data-reveal]");
      revealObserver = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, {threshold:.12, rootMargin:"0px 0px -40px 0px"});
      items.forEach((item,index)=>{
        item.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
        revealObserver.observe(item);
      });
    }



    // Hero video: muted by default, sound is opt-in, and playback pauses off-screen.
    const heroVideo = document.getElementById("heroVideo");
    const heroVideoControls = document.getElementById("heroVideoControls");
    const videoPlayToggle = document.getElementById("videoPlayToggle");
    const videoMuteToggle = document.getElementById("videoMuteToggle");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let heroVideoVisible = true;
    let heroVideoManualPause = false;
    let heroVideoObserver;

    function videoText(key, lang=currentLang){
      return text?.[lang]?.[key] || text?.en?.[key] || "";
    }

    function setVideoIcon(button, visibleSelector){
      if(!button) return;
      button.querySelectorAll(".video-icon").forEach(icon=>{
        icon.hidden = !icon.matches(visibleSelector);
      });
    }

    function updateVideoControls(){
      if(!heroVideo) return;

      const isPaused = heroVideo.paused;
      if(videoPlayToggle){
        const playKey = isPaused ? "video.play" : "video.pause";
        const playLabel = videoText(playKey);
        videoPlayToggle.setAttribute("aria-label", playLabel);
        videoPlayToggle.setAttribute("title", playLabel);
        setVideoIcon(videoPlayToggle, isPaused ? ".icon-play" : ".icon-pause");
      }

      if(videoMuteToggle){
        const soundKey = heroVideo.muted ? "video.unmute" : "video.mute";
        const soundLabel = videoText(soundKey);
        videoMuteToggle.setAttribute("aria-label", soundLabel);
        videoMuteToggle.setAttribute("title", soundLabel);
        videoMuteToggle.setAttribute("aria-pressed", heroVideo.muted ? "false" : "true");
        setVideoIcon(videoMuteToggle, heroVideo.muted ? ".icon-muted" : ".icon-sound");
      }
    }

    function updateVideoLanguage(lang){
      if(!heroVideo) return;
      heroVideo.setAttribute("aria-label", videoText("video.label", lang));
      if(heroVideoControls) heroVideoControls.setAttribute("aria-label", videoText("video.controls", lang));
      updateVideoControls();
    }

    function playHeroVideo(){
      if(!heroVideo) return;
      const playPromise = heroVideo.play();
      if(playPromise && typeof playPromise.catch === "function"){
        playPromise.catch(()=>updateVideoControls());
      }
    }

    function pauseHeroVideo({mute=false}={}){
      if(!heroVideo) return;
      heroVideo.pause();
      if(mute) heroVideo.muted = true;
      updateVideoControls();
    }

    function initHeroVideo(){
      if(!heroVideo || !videoPlayToggle || !videoMuteToggle) return;

      // Always enter silently. The visitor must explicitly opt in to sound.
      heroVideo.muted = true;
      heroVideoManualPause = reducedMotionQuery.matches;
      updateVideoLanguage(currentLang);

      videoPlayToggle.addEventListener("click", ()=>{
        if(heroVideo.paused){
          heroVideoManualPause = false;
          playHeroVideo();
        }else{
          heroVideoManualPause = true;
          pauseHeroVideo();
        }
      });

      videoMuteToggle.addEventListener("click", ()=>{
        heroVideo.muted = !heroVideo.muted;
        updateVideoControls();
      });

      heroVideo.addEventListener("play", updateVideoControls);
      heroVideo.addEventListener("pause", updateVideoControls);
      heroVideo.addEventListener("volumechange", updateVideoControls);

      // Loop visually, but mute again after an audible loop so narration never repeats endlessly.
      heroVideo.addEventListener("ended", ()=>{
        heroVideo.currentTime = 0;
        heroVideo.muted = true;

        if(reducedMotionQuery.matches){
          heroVideoManualPause = true;
          updateVideoControls();
          return;
        }

        if(!heroVideoManualPause && heroVideoVisible && !document.hidden){
          playHeroVideo();
        }else{
          updateVideoControls();
        }
      });

      if("IntersectionObserver" in window){
        heroVideoObserver = new IntersectionObserver((entries)=>{
          const entry = entries[0];
          heroVideoVisible = Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= .18);

          if(!heroVideoVisible){
            pauseHeroVideo({mute:true});
            return;
          }

          if(!heroVideoManualPause && !reducedMotionQuery.matches && !document.hidden){
            playHeroVideo();
          }
        }, {threshold:[0,.18,.5]});
        heroVideoObserver.observe(heroVideo);
      }else if(!reducedMotionQuery.matches){
        playHeroVideo();
      }

      document.addEventListener("visibilitychange", ()=>{
        if(document.hidden){
          pauseHeroVideo({mute:true});
        }else if(heroVideoVisible && !heroVideoManualPause && !reducedMotionQuery.matches){
          playHeroVideo();
        }
      });

      const onReducedMotionChange = (event)=>{
        if(event.matches){
          heroVideoManualPause = true;
          pauseHeroVideo({mute:true});
        }
      };

      if(typeof reducedMotionQuery.addEventListener === "function"){
        reducedMotionQuery.addEventListener("change", onReducedMotionChange);
      }else if(typeof reducedMotionQuery.addListener === "function"){
        reducedMotionQuery.addListener(onReducedMotionChange);
      }
    }

    loadCmsContent()
      .catch(error => {
        // The checked-in fallback content keeps the site usable if a content file is unavailable.
        console.error("Tower Petrol CMS content could not be loaded; using the bundled fallback content.", error);
      })
      .finally(()=>{
        initHeroVideo();
        applyLanguage(currentLang);
      });
  
