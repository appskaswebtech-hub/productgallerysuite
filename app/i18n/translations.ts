import { DEFAULT_LOCALE, type SupportedLocale } from "./languages";

const en = {
  "common.back": "Back",
  "common.cancel": "Cancel",
  "common.language": "Language",
  "nav.dashboard": "Dashboard",
  "nav.products": "Products",
  "nav.analytics": "Analytics",
  "analytics.pageTitle": "Gallery analytics",
  "analytics.intro": "How shoppers are using your product galleries.",
  "analytics.rangeLabel": "Date range",
  "analytics.range7": "Last 7 days",
  "analytics.range30": "Last 30 days",
  "analytics.range90": "Last 90 days",
  "analytics.dailyChartTitle": "Gallery views per day",
  "analytics.productTableHeading": "By product",
  "analytics.colProduct": "Product",
  "analytics.noData": "No activity recorded for this period yet.",
  "analytics.productRemoved": "Removed product ({id})",
  "analytics.peakLabel": "peak {count}",
  "analytics.emptyHint": "Stats appear once shoppers browse your galleries.",
  "dashboard.viewAnalytics": "View full analytics",
  "nav.billing": "Billing",
  "nav.settings": "Settings",
  "nav.help": "Help",

  "products.pageTitle": "Products",
  "products.heroTagline":
    "Choose the products that use the Nest Gallery slider, and set how it looks and behaves.",
  "products.addProducts": "Add products",
  "products.manageProducts": "Manage products",
  "products.saveProducts": "Save products",
  "products.badgeDefault": "Default",
  "products.badgeDraft": "Draft",
  "products.confirmDiscardHeading": "Discard draft?",
  "products.confirmDiscardBody":
    "The unpublished changes to {product} will be lost. Its published options stay as they are.",
  "products.toastDraftPublished": "Draft published",
  "products.badgeCustom": "Customised",
  "products.defaultsHeading": "Default slider & zoom options",
  "products.defaultsIntro":
    "These apply to every product that has not been customised individually.",
  "products.optionsHeading": "Slider & zoom options",
  "products.optionsIntro":
    "Set how the slider and zoom behave on this product specifically.",
  "products.useShopDefaults": "Use the default options",
  "products.useShopDefaultsHelp":
    "Untick to give this product its own settings. While ticked it follows the defaults from the Products page, including any later changes.",
  "products.editDefaults": "Edit default options",
  "products.toastProductsSaved": "Products saved",
  "products.toastDefaultsSaved": "Default options saved",
  "products.toastOptionsSaved": "Product options saved",
  "products.saveAsDraft": "Save as draft",
  "products.publish": "Publish",
  "products.discardDraft": "Discard draft",
  "products.draftBannerHeading": "Unpublished changes",
  "products.draftBannerBody":
    "These options are saved as a draft. Your storefront keeps showing the published options until you publish them.",
  "products.toastDraftSaved": "Draft saved",
  "products.toastDraftDiscarded": "Draft discarded",
  "products.notFoundHeading": "Product not found",
  "products.notFoundBody":
    "This product is not in your Nest Gallery list. It may have been removed here, deleted in Shopify, or fall outside the limit of your current plan.",
  "products.backToProducts": "Back to products",
  "products.confirmRemoveHeading": "Remove from Nest Gallery?",
  "products.confirmRemoveBody":
    "{product} will no longer use the Nest Gallery slider, and its custom options and variant image mapping will be lost. You can add it again later, but those settings will not come back.",
  "products.confirmRemoveAllBody":
    "All {count} products will stop using the Nest Gallery slider, and their custom options and variant image mappings will be lost. This cannot be undone.",
  "products.confirmRemoveButton": "Remove",

  "dashboard.pageTitle": "Nest Gallery",
  "dashboard.selectProducts": "Select products",
  "dashboard.heroTitle": "Nest Gallery",
  "dashboard.heroHeadline": "A refined image gallery for your storefront",
  "dashboard.heroTagline":
    "Curate thumbnails, zoom, and variant imagery product by product.",
  "dashboard.dashboardSection": "Dashboard",
  "dashboard.selectedProducts": "Selected products",
  "dashboard.currentPlan": "Current plan",
  "dashboard.manageBilling": "Manage billing",
  "dashboard.mappedVariants": "Mapped variants",
  "dashboard.zoomGallery": "Zoom gallery",
  "dashboard.enabled": "Enabled",
  "dashboard.hidden": "Hidden",
  "dashboard.unlimited": "Unlimited",
  "dashboard.sliderSettings": "Slider settings",
  "dashboard.sliderSettingsIntro":
    "Choose the products where the storefront image slider should appear. Products not selected here will keep the normal theme gallery.",
  "dashboard.layoutGroup": "Layout",
  "dashboard.imageTransition": "Transition on click",
  "dashboard.hoverTransition": "Transition on hover",
  "dashboard.transitionNone": "None",
  "dashboard.transitionFade": "Fade",
  "dashboard.transitionSlide": "Slide",
  "dashboard.transitionZoom": "Zoom",
  "dashboard.stageLayout": "Main image layout",
  "dashboard.stageLayoutSingle": "Single image",
  "dashboard.stageLayoutCarousel": "Carousel",
  "dashboard.carouselPerView": "Images per view",
  "dashboard.carouselNavigation": "Carousel navigation",
  "dashboard.carouselNavArrows": "Arrows",
  "dashboard.carouselNavSlider": "Slider below",
  "dashboard.carouselNavBoth": "Both",
  "dashboard.transitionCarouselNote":
    "Not used by the carousel layout, which scrolls instead of swapping the image.",
  "dashboard.thumbnailShape": "Thumbnail shape",
  "dashboard.shapeSquare": "Sharp square",
  "dashboard.shapeRounded": "Rounded square",
  "dashboard.shapeCircle": "Circular",
  "dashboard.shapePolaroid": "Polaroid",
  "dashboard.shapeCard": "Rich card",
  "dashboard.thumbnailHoverEffect": "Thumbnail hover effect",
  "dashboard.thumbnailHoverEffectHelp":
    "Polaroid and rich card always show their caption. This adds an effect on top.",
  "dashboard.hoverEffectLift": "Lift & shadow",
  "dashboard.hoverEffectCaption": "Caption overlay",
  "dashboard.thumbnailPosition": "Thumbnail position",
  "dashboard.thumbnailNavigation": "Thumbnail scrolling",
  "dashboard.thumbnailNavigationHelp":
    "How shoppers scroll the thumbnail strip when it holds more than fits. The control follows the position above — up and down beside the image, left and right above or below it.",
  "dashboard.thumbnailNavNone": "Browser scrollbar",
  "dashboard.thumbnailNavArrows": "Arrows",
  "dashboard.thumbnailNavScrollbar": "Scroll bar",
  "dashboard.left": "Left",
  "dashboard.right": "Right",
  "dashboard.top": "Top",
  "dashboard.bottom": "Bottom",
  "dashboard.thumbnailSize": "Thumbnail size",
  "dashboard.small": "Small",
  "dashboard.medium": "Medium",
  "dashboard.default": "Default",
  "dashboard.large": "Large",
  "dashboard.extraLarge": "Extra large",
  "dashboard.maximum": "Maximum",
  "dashboard.syncVariantImages": "Change image when variant changes",
  "dashboard.hideThumbnails": "Hide thumbnails",
  "dashboard.hideZoomIcon": "Hide zoom icon",
  "dashboard.zoomIconPosition": "Zoom icon position",
  "dashboard.topLeft": "Top left",
  "dashboard.topRight": "Top right",
  "dashboard.bottomLeft": "Bottom left",
  "dashboard.bottomRight": "Bottom right",
  "dashboard.svgGroup": "Custom SVG icons",
  "dashboard.previousArrowSvg": "Previous arrow SVG",
  "dashboard.nextArrowSvg": "Next arrow SVG",
  "dashboard.zoomIconSvg": "Zoom icon SVG",
  "dashboard.addProducts": "Add products",
  "dashboard.removeAll": "Remove all",
  "dashboard.selectedProductsHeading": "Selected products ({count})",
  "dashboard.emptyStateText":
    "No products selected yet. Choose products to bring the gallery slider to their pages.",
  "dashboard.mappedVariantsLine": "Mapped variants: {mapped} / {total}",
  "dashboard.open": "Open",
  "dashboard.remove": "Remove",
  "dashboard.saveSettings": "Save settings",
  "dashboard.livePreview": "Live preview",
  "dashboard.livePreviewCaption":
    "Reflects your current thumbnail and zoom icon settings.",
  "dashboard.livePreviewDefaults":
    "Reflects your default thumbnail and zoom icon options. Customised products may differ.",
  "dashboard.analyticsSection": "Gallery analytics",
  "dashboard.analyticsIntro": "Shopper activity in your galleries over the last 30 days.",
  "dashboard.analyticsEmpty":
    "No activity recorded yet. Numbers appear once shoppers visit your product pages.",
  "dashboard.analyticsLocked":
    "Gallery analytics show how shoppers use your galleries — images browsed, zooms and full-screen opens. Available on the Enterprise plan.",
  "dashboard.analyticsUpgrade": "Upgrade to Enterprise",
  "dashboard.statGalleryViews": "Gallery views",
  "dashboard.statImageViews": "Images browsed",
  "dashboard.statZooms": "Zooms",
  "dashboard.statLightbox": "Full-screen opens",
  "dashboard.statGalleryViewsCount": "{count} views",
  "dashboard.breakdownTitle": "Activity breakdown",
  "dashboard.topProducts": "Most viewed products",
  "billing.featureAnalytics": "Gallery analytics",
  "billing.rowAnalytics": "Gallery analytics",
  "dashboard.themeSetup": "Theme setup",
  "dashboard.themeSetupText":
    "Add the Nest Gallery product slider app block to the product template in the theme editor. The block checks these settings and only renders on selected products.",
  "dashboard.toastProductsRemoved": "Products removed",
  "dashboard.toastSettingsSaved": "Slider settings saved",
  "dashboard.toastPlanLimit": "Your {plan} plan allows up to {limit} products.",

  "billing.breadcrumb": "Nest Gallery",
  "billing.pageTitle": "Billing",
  "billing.gateHeading": "Choose a plan to continue",
  "billing.gateBody":
    "Nest Gallery needs an active plan before you can set up your galleries. Pick a plan to unlock the app.",
  "billing.gateAction": "See plans",
  "billing.gateBadge": "Get started",
  "billing.gatePopular": "Most popular",
  "billing.gatePerMonth": "/ month",
  "billing.gateStartWith": "Start with {plan}",
  "billing.gateFooter":
    "Cancel anytime from your Shopify admin · Billed in USD · Charged securely through Shopify",
  "billing.heroTagline":
    "Pick the plan that fits how many products need the Nest Gallery slider.",
  "billing.choosePlan": "Choose a plan",
  "billing.currentPlanBadge": "Current plan",
  "billing.mostPopular": "Most popular",
  "billing.perMonth": "/ month",
  "billing.currentPlanButton": "Current plan",
  "billing.chooseStarter": "Choose Starter",
  "billing.choosePrefix": "Choose",
  "billing.comparePlans": "Compare plans",
  "billing.feature": "Feature",
  "billing.rowProducts": "Products",
  "billing.rowZoomGallery": "Zoom gallery",
  "billing.rowVariantMapping": "Variant image mapping",
  "billing.rowCustomArrows": "Custom arrows & zoom icon",
  "billing.rowPrioritySupport": "Priority support",
  "billing.featureUseUpTo5": "Use on up to 5 products",
  "billing.featureProductSlider": "Product image slider",
  "billing.featureUseUpTo100": "Use on up to 100 products",
  "billing.featureCustomArrows": "Custom arrows and zoom icon",
  "billing.featureUseUnlimited": "Use on unlimited products",
  "billing.featureEverythingBasic": "Everything in Basic",
  "billing.featureUnlimitedMapping": "Unlimited variant image mapping",
  "billing.free": "Free",
  "billing.toastStarterSelected": "Starter plan selected",
  "billing.toastInvalidPlan": "Select a valid plan",

  "mapping.breadcrumb": "Nest Gallery",
  "mapping.heading": "Variant image mapping",
  "mapping.intro":
    "Pick a variant, then choose which product images should appear inside the zoom gallery for that variant.",
  "mapping.imagesForVariant": "Images for {variant}",
  "mapping.selectedVariant": "selected variant",
  "mapping.noImages": "No product images found.",
  "mapping.addImages": "Add images",
  "mapping.addImagesHelp":
    "Upload images to this product in Shopify. JPG, PNG, GIF or WEBP, up to 20 MB each.",
  "mapping.toastUploaded": "{count} image(s) uploaded.",
  "mapping.toastUploadProcessing":
    "Shopify is still processing them — they appear here in a few seconds.",
  "mapping.toastUploadFailed": "Upload failed: {reason}",
  "mapping.toastUploadNoFiles": "Choose at least one image to upload.",
  "mapping.uploadTooLarge": "{filename} is larger than 20 MB.",
  "mapping.uploadBadType": "{filename} is not an image.",
  "mapping.uploadTooMany": "Upload at most 10 images at a time.",
  "mapping.addVideos": "Add videos",
  "mapping.addVideosHelp":
    "Upload videos to this product in Shopify. MP4, MOV or WebM, up to 1 GB and 10 minutes each. Videos play when a shopper opens the gallery.",
  "mapping.addExternalVideo": "Add video link",
  "mapping.videoTooLong": "{filename} is longer than 10 minutes, which is Shopify's limit.",
  "mapping.externalVideoLabel": "YouTube or Vimeo URL",
  "mapping.externalVideoHelp":
    "Embeds the video without uploading it. Only YouTube and Vimeo links are supported.",
  "mapping.externalVideoInvalid": "Enter a YouTube or Vimeo link.",
  "mapping.videoTooLarge": "{filename} is larger than 1 GB.",
  "mapping.videoBadType": "{filename} is not an MP4 or MOV video.",
  "mapping.videoTooMany": "Upload at most 5 videos at a time.",
  "mapping.videoBadUrl": "Some videos could not be added because they were not uploaded to Shopify.",
  "mapping.videoNoTarget": "Shopify did not return an upload slot.",
  "mapping.videoUploadProgress": "Uploading… {percent}%",
  "mapping.videoProcessing":
    "Shopify is processing the video. It appears here once encoding finishes, which can take a few minutes.",
  "mapping.videoBadge": "Video",
  "mapping.toastVideosAttached": "{count} video(s) added.",
  "mapping.videoProcessingBadge": "Processing",
  "mapping.videoFailedBadge": "Failed",
  "mapping.mediaPending": "Preview not ready yet",
  "mapping.deleteMedia": "Remove from this product",
  "mapping.confirmDeleteHeading": "Remove this media?",
  "mapping.confirmDeleteBody":
    "{media} will be removed from this product's gallery, and cleared from any variant using it. The file stays in Content → Files, so you can add it again later.",
  "mapping.confirmDeleteFallbackName": "This media",
  "mapping.confirmDeleteButton": "Remove",
  "mapping.toastMediaDeleted": "Media removed.",
  "mapping.toastMediaDeleteFailed": "Could not remove the media: {reason}",
  "mapping.mediaErrorUnknown": "Shopify could not process this file. Try uploading it again.",

  /* Shopify MediaErrorCode → what the merchant should do about it. Codes with no entry
     here fall back to Shopify's own message; see `MediaErrorText`. */
  "mediaError.DUPLICATE_FILENAME_ERROR":
    "A file with this name already exists. Rename it and upload again.",
  "mediaError.EXTERNAL_VIDEO_EMBED_DISABLED":
    "This video's owner has disabled embedding. Use a different video, or allow embedding in its settings.",
  "mediaError.EXTERNAL_VIDEO_EMBED_NOT_FOUND_OR_TRANSCODING":
    "The video could not be found, or is still processing on YouTube or Vimeo. Try again shortly.",
  "mediaError.EXTERNAL_VIDEO_INVALID_ASPECT_RATIO":
    "This video's aspect ratio is not supported. Re-upload it to YouTube or Vimeo at a standard ratio.",
  "mediaError.EXTERNAL_VIDEO_NOT_FOUND":
    "No video was found at that link. Check the URL and try again.",
  "mediaError.EXTERNAL_VIDEO_UNLISTED":
    "This video is private or unlisted. Make it public, then add it again.",
  "mediaError.FILE_STORAGE_LIMIT_EXCEEDED":
    "Your store has run out of file storage. Remove some files in Content → Files, then try again.",
  "mediaError.IMAGE_DOWNLOAD_FAILURE":
    "Shopify could not download this image. Try uploading it again.",
  "mediaError.IMAGE_PROCESSING_FAILURE":
    "Shopify could not process this image. Re-save it in another editor and upload again.",
  "mediaError.INVALID_IMAGE_ASPECT_RATIO":
    "This image's aspect ratio is not supported. Crop it and upload again.",
  "mediaError.INVALID_IMAGE_FILE_SIZE": "This image is too large. Compress it and upload again.",
  "mediaError.INVALID_IMAGE_RESOLUTION":
    "This image's resolution is above Shopify's limit. Scale it down and upload again.",
  "mediaError.INVALID_SIGNED_URL":
    "The upload link expired before the file finished. Upload it again.",
  "mediaError.MEDIA_TIMEOUT_ERROR":
    "Another change to this media was still running. Wait a moment and try again.",
  "mediaError.UNKNOWN": "Shopify could not process this file. Try uploading it again.",
  "mediaError.UNSUPPORTED_IMAGE_FILE_TYPE":
    "This image format is not supported. Use JPG, PNG, GIF or WEBP.",
  "mediaError.VIDEO_INVALID_FILETYPE_ERROR":
    "This video format is not supported. Use MP4 or MOV.",
  "mediaError.VIDEO_MAX_DURATION_ERROR":
    "This video is longer than Shopify allows. Trim it and upload again.",
  "mediaError.VIDEO_MAX_HEIGHT_ERROR":
    "This video is taller than Shopify allows. Scale it down and upload again.",
  "mediaError.VIDEO_MAX_WIDTH_ERROR":
    "This video is wider than Shopify allows. Scale it down and upload again.",
  "mediaError.VIDEO_METADATA_READ_ERROR":
    "Shopify could not read this video's details. Re-export it and upload again.",
  "mediaError.VIDEO_MIN_DURATION_ERROR":
    "This video is too short. Use a longer clip and upload again.",
  "mediaError.VIDEO_MIN_HEIGHT_ERROR":
    "This video is too short in height. Use a larger resolution and upload again.",
  "mediaError.VIDEO_MIN_WIDTH_ERROR":
    "This video is too narrow. Use a larger resolution and upload again.",
  "mediaError.VIDEO_VALIDATION_ERROR":
    "This video did not pass Shopify's checks. Re-export it as MP4 and upload again.",
  "mapping.reorderHandle": "Reorder: position {position} of {total}",
  "mapping.reorderHelp":
    "Drag the handle on a tile to reorder the gallery, or focus it and use the arrow keys. This order is what shoppers see on the storefront.",
  "mapping.addFromShopify": "Add from Shopify",
  "mapping.pickerHeading": "Add images from Shopify",
  "mapping.pickerFiles": "Files library",
  "mapping.pickerProducts": "Other products",
  "mapping.pickerSearch": "Search images",
  "mapping.pickerEmpty": "No images found.",
  "mapping.pickerLoadMore": "Load more",
  "mapping.pickerAdd": "Add selected",
  "mapping.pickerSelected": "{count} selected",
  "mapping.pickerCopyNote":
    "The image is copied onto this product. The original stays where it is.",
  "mapping.pickerBadUrl": "Some images could not be added because they are not Shopify images.",
  "mapping.toastAttached": "{count} image(s) added.",
  "mapping.show": "Show",
  "mapping.caption": "Caption",
  "mapping.captionHelp":
    "Shown by the polaroid, rich card and caption overlay thumbnail styles. Applies to every variant. Falls back to the image's alt text.",
  "mapping.variantsHeading": "Variants",
  "mapping.noVariants": "No variants found for this product.",
  "mapping.mappedCount": "{count} mapped",
  "mapping.unmapped": "Unmapped",
  "mapping.saveMapping": "Save mapping",
  "mapping.toastSaved": "Image mapping saved",
  "mapping.toastUpgrade": "Upgrade your plan to map this product.",

  "settings.breadcrumb": "Nest Gallery",
  "settings.pageTitle": "Settings",
  "settings.heroTagline":
    "App-wide options that apply to every product using the Nest Gallery slider.",
  "settings.generalGroup": "General",
  "settings.appEnabled": "Enable Nest Gallery on the storefront",
  "settings.appEnabledHelp":
    "Turn this off to restore your theme's own gallery on every product without changing any other setting.",
  "settings.statusLive": "Live",
  "settings.statusPaused": "Paused",
  "settings.defaultLanguage": "Default language",
  "settings.defaultLanguageHelp":
    "Used for the app's admin pages when no language has been chosen in this browser.",
  "settings.zoomGroup": "Zoom",
  "settings.zoomTrigger": "Zoom trigger",
  "settings.zoomTriggerHelp":
    "On click, the magnifier icon turns zoom on and off, and the full-screen gallery opens by clicking the image instead.",
  "settings.zoomTriggerHover": "On hover",
  "settings.zoomTriggerClick": "On click",
  "settings.zoomTriggerOff": "Off",
  "settings.zoomLevel": "Zoom level",
  "settings.behaviourGroup": "Gallery behaviour",
  "settings.loopSlides": "Loop slides",
  "settings.loopSlidesHelp": "Continue from the last image back to the first.",
  "settings.hoverNavigation": "Navigate images on hover",
  "settings.hoverNavigationHelp":
    "Resting the cursor on one half of the image moves forward through the images, the other half moves back. Stops when the cursor leaves the image.",
  "settings.hoverNavigationDisabled":
    "Not available while Zoom trigger is set to On hover — both would react to the same mouse movement. Choose On click or Off to use this.",
  "settings.hoverSpeed": "Hover speed",
  "settings.hoverSpeedHelp":
    "Delay between images while hovering, in milliseconds. Lower is faster.",
  "settings.hoverAxis": "Hover direction",
  "settings.hoverAxisHelp":
    "Horizontal splits the image left and right — the left half moves back, the right half forward. Vertical splits it top and bottom.",
  "settings.hoverAxisHorizontal": "Horizontal",
  "settings.hoverAxisVertical": "Vertical",
  "settings.hoverInvert": "Invert hover direction",
  "settings.hoverInvertHelp":
    "Swaps the two halves, so the half that normally moves forward moves back instead.",
  "settings.keyboardNavigation": "Keyboard navigation",
  "settings.keyboardNavigationHelp":
    "Move between images with the arrow keys. Esc always closes the zoom gallery.",
  "settings.transitionSpeed": "Transition speed",
  "settings.transitionSpeedHelp":
    "How long the change between images takes. Ignored when the transition is None. Hover navigation shortens it to fit the hover speed.",
  "settings.replaceThemeGallery": "Replace the theme gallery",
  "settings.replaceThemeGalleryHelp":
    "When off, Nest Gallery renders alongside your theme's gallery instead of hiding it.",
  "settings.performanceGroup": "Performance",
  "settings.lazyLoadImages": "Lazy-load thumbnails",
  "settings.lazyLoadImagesHelp":
    "Defer offscreen thumbnails until they are needed. The main image always loads immediately.",
  "settings.appearanceGroup": "Appearance",
  "settings.accentColor": "Accent colour",
  "settings.accentColorHelp":
    "Used for the active thumbnail and the controls, in both the slider and the zoom gallery.",
  "settings.accentColorInvalid":
    "Enter a six-digit hex colour, for example #111111.",
  "settings.saveSettings": "Save settings",
  "settings.resetGroup": "Reset",
  "settings.resetIntro":
    "Restore every option on this page to its default. Your selected products and slider settings are not affected.",
  "settings.resetButton": "Reset to defaults",
  "settings.toastSaved": "Settings saved",
  "settings.toastSaveFailed": "Could not save settings. Please try again.",
  "settings.toastReset": "Settings reset to defaults",
  "settings.sliderOptionsMoved":
    "Slider and zoom options now live on the Products page, where they can be set per product.",

  "help.breadcrumb": "Nest Gallery",
  "help.pageTitle": "Help",
  "help.heroTagline":
    "Set up Nest Gallery, learn how it behaves, and fix the most common issues.",
  "help.yourSetup": "Your setup",
  "help.setupShop": "Store",
  "help.setupPlan": "Plan",
  "help.setupProducts": "Products using the slider",
  "help.quickStart": "Quick start",
  "help.step1Title": "Add the app block to your theme",
  "help.step1Text":
    "In the theme editor, open your product template and add the Nest Gallery product slider app block. The block reads your settings and only renders on the products you select.",
  "help.step2Title": "Select your products",
  "help.step2Text":
    "On the Dashboard, choose the products where the slider should appear. Products you do not select keep the normal theme gallery.",
  "help.step3Title": "Map variant images",
  "help.step3Text":
    "Open a selected product and pick, for each variant, which product images should appear in the zoom gallery.",
  "help.step4Title": "Adjust the look and behaviour",
  "help.step4Text":
    "Thumbnail position, size and custom icons live on the Dashboard. App-wide options such as zoom, looping and the accent colour live on the Settings page.",
  "help.faq": "Frequently asked questions",
  "help.faq1Q": "Will Nest Gallery replace my theme's gallery?",
  "help.faq1A":
    "Yes. By default it hides your theme's own product gallery and renders in its place. Switch off \"Replace the theme gallery\" in Settings and both galleries will be shown instead.",
  "help.faq2Q": "Why are the thumbnails missing on some products?",
  "help.faq2A":
    "Thumbnails are hidden automatically on products that have only a single default variant, and whenever \"Hide thumbnails\" is enabled on the Dashboard.",
  "help.faq3Q": "Are videos and 3D models supported?",
  "help.faq3A":
    "Not yet. The slider only shows product images; videos and 3D models are skipped.",
  "help.faq4Q": "My custom SVG icon is not showing. Why?",
  "help.faq4A":
    "Custom icons are sanitised for security. The value must start with <svg and cannot contain a script tag, an on… event attribute, or a javascript: URL. Anything else falls back to the default icon.",
  "help.faq5Q": "What happens if I go over my plan's product limit?",
  "help.faq5A":
    "Only the first products up to your limit keep rendering the slider. Nothing is deleted, so upgrading restores the rest immediately.",
  "help.faq6Q": "What happens to my data if I uninstall?",
  "help.faq6A":
    "All Nest Gallery data for your store — selected products, variant image mapping and settings — is deleted when the app is uninstalled.",
  "help.troubleshooting": "The slider is not showing up",
  "help.troubleshoot1":
    "Check that the Nest Gallery product slider app block is added to the product template in the theme editor.",
  "help.troubleshoot2":
    "Check that the product is in the selected list on the Dashboard.",
  "help.troubleshoot3":
    "Check that \"Enable Nest Gallery on the storefront\" is on in Settings.",
  "help.troubleshoot4":
    "Check that you are on a product page — the block only renders on the product template.",
  "help.support": "Still stuck?",
  "help.supportText":
    "Email us the details above along with the product URL and we will take a look.",
  "help.supportEmail": "Email support",
  "help.prioritySupportOn": "Your Enterprise plan includes priority support.",
  "help.prioritySupportOff": "Upgrade to Enterprise for priority support.",
  "help.openSettings": "Open settings",
  "help.openDashboard": "Open dashboard",
};

export type TranslationKey = keyof typeof en;

const es: Record<TranslationKey, string> = {
  "common.back": "Atrás",
  "common.cancel": "Cancelar",
  "common.language": "Idioma",
  "nav.dashboard": "Panel",
  "nav.products": "Productos",
  "nav.analytics": "Analíticas",
  "analytics.pageTitle": "Analíticas de la galería",
  "analytics.intro": "Cómo usan los compradores tus galerías de producto.",
  "analytics.rangeLabel": "Periodo",
  "analytics.range7": "Últimos 7 días",
  "analytics.range30": "Últimos 30 días",
  "analytics.range90": "Últimos 90 días",
  "analytics.dailyChartTitle": "Vistas de galería por día",
  "analytics.productTableHeading": "Por producto",
  "analytics.colProduct": "Producto",
  "analytics.noData": "Todavía no hay actividad registrada en este periodo.",
  "analytics.productRemoved": "Producto eliminado ({id})",
  "analytics.peakLabel": "máximo {count}",
  "analytics.emptyHint":
    "Las estadísticas aparecen cuando los compradores exploran tus galerías.",
  "dashboard.viewAnalytics": "Ver analíticas completas",
  "nav.billing": "Facturación",
  "nav.settings": "Ajustes",
  "nav.help": "Ayuda",

  "products.pageTitle": "Productos",
  "products.heroTagline":
    "Elige los productos que usan el carrusel de Nest Gallery y define su aspecto y comportamiento.",
  "products.addProducts": "Añadir productos",
  "products.manageProducts": "Gestionar productos",
  "products.saveProducts": "Guardar productos",
  "products.badgeDefault": "Predeterminado",
  "products.badgeDraft": "Borrador",
  "products.confirmDiscardHeading": "¿Descartar el borrador?",
  "products.confirmDiscardBody":
    "Se perderán los cambios sin publicar de {product}. Sus opciones publicadas no cambian.",
  "products.toastDraftPublished": "Borrador publicado",
  "products.badgeCustom": "Personalizado",
  "products.defaultsHeading": "Opciones predeterminadas de carrusel y zoom",
  "products.defaultsIntro":
    "Se aplican a todos los productos que no se hayan personalizado individualmente.",
  "products.optionsHeading": "Opciones de carrusel y zoom",
  "products.optionsIntro":
    "Define el comportamiento del carrusel y del zoom para este producto en concreto.",
  "products.useShopDefaults": "Usar las opciones predeterminadas",
  "products.useShopDefaultsHelp":
    "Desmarca para dar a este producto sus propios ajustes. Mientras esté marcado, sigue los valores predeterminados de la página Productos, incluidos los cambios posteriores.",
  "products.editDefaults": "Editar las opciones predeterminadas",
  "products.toastProductsSaved": "Productos guardados",
  "products.toastDefaultsSaved": "Opciones predeterminadas guardadas",
  "products.toastOptionsSaved": "Opciones del producto guardadas",
  "products.saveAsDraft": "Guardar como borrador",
  "products.publish": "Publicar",
  "products.discardDraft": "Descartar borrador",
  "products.draftBannerHeading": "Cambios sin publicar",
  "products.draftBannerBody":
    "Estas opciones están guardadas como borrador. Tu tienda sigue mostrando las opciones publicadas hasta que las publiques.",
  "products.toastDraftSaved": "Borrador guardado",
  "products.toastDraftDiscarded": "Borrador descartado",
  "products.notFoundHeading": "Producto no encontrado",
  "products.notFoundBody":
    "Este producto no está en tu lista de Nest Gallery. Puede que se haya quitado aquí, se haya eliminado en Shopify o quede fuera del límite de tu plan actual.",
  "products.backToProducts": "Volver a productos",
  "products.confirmRemoveHeading": "¿Quitar de Nest Gallery?",
  "products.confirmRemoveBody":
    "{product} dejará de usar el carrusel de Nest Gallery y se perderán sus opciones personalizadas y su asignación de imágenes por variante. Puedes volver a añadirlo más adelante, pero esos ajustes no se recuperarán.",
  "products.confirmRemoveAllBody":
    "Los {count} productos dejarán de usar el carrusel de Nest Gallery y se perderán sus opciones personalizadas y sus asignaciones de imágenes por variante. Esta acción no se puede deshacer.",
  "products.confirmRemoveButton": "Quitar",

  "dashboard.pageTitle": "Nest Gallery",
  "dashboard.selectProducts": "Seleccionar productos",
  "dashboard.heroTitle": "Nest Gallery",
  "dashboard.heroHeadline": "Una galería de imágenes refinada para tu tienda",
  "dashboard.heroTagline":
    "Personaliza miniaturas, zoom e imágenes por variante, producto a producto.",
  "dashboard.dashboardSection": "Panel",
  "dashboard.selectedProducts": "Productos seleccionados",
  "dashboard.currentPlan": "Plan actual",
  "dashboard.manageBilling": "Gestionar facturación",
  "dashboard.mappedVariants": "Variantes asignadas",
  "dashboard.zoomGallery": "Galería de zoom",
  "dashboard.enabled": "Activado",
  "dashboard.hidden": "Oculto",
  "dashboard.unlimited": "Ilimitado",
  "dashboard.sliderSettings": "Ajustes del carrusel",
  "dashboard.sliderSettingsIntro":
    "Elige los productos donde debe aparecer el carrusel de imágenes de la tienda. Los productos no seleccionados aquí mantendrán la galería normal del tema.",
  "dashboard.layoutGroup": "Diseño",
  "dashboard.imageTransition": "Transición al hacer clic",
  "dashboard.hoverTransition": "Transición al pasar el cursor",
  "dashboard.transitionNone": "Ninguna",
  "dashboard.transitionFade": "Fundido",
  "dashboard.transitionSlide": "Deslizamiento",
  "dashboard.transitionZoom": "Zoom",
  "dashboard.stageLayout": "Diseño de la imagen principal",
  "dashboard.stageLayoutSingle": "Una sola imagen",
  "dashboard.stageLayoutCarousel": "Carrusel",
  "dashboard.carouselPerView": "Imágenes visibles",
  "dashboard.carouselNavigation": "Navegación del carrusel",
  "dashboard.carouselNavArrows": "Flechas",
  "dashboard.carouselNavSlider": "Barra debajo",
  "dashboard.carouselNavBoth": "Ambas",
  "dashboard.transitionCarouselNote":
    "No se usa con el diseño de carrusel, que se desplaza en lugar de cambiar la imagen.",
  "dashboard.thumbnailShape": "Forma de las miniaturas",
  "dashboard.shapeSquare": "Cuadrado recto",
  "dashboard.shapeRounded": "Cuadrado redondeado",
  "dashboard.shapeCircle": "Circular",
  "dashboard.shapePolaroid": "Polaroid",
  "dashboard.shapeCard": "Tarjeta enriquecida",
  "dashboard.thumbnailHoverEffect": "Efecto al pasar el cursor",
  "dashboard.thumbnailHoverEffectHelp":
    "Polaroid y tarjeta enriquecida siempre muestran su leyenda. Esto añade un efecto encima.",
  "dashboard.hoverEffectLift": "Elevar y sombra",
  "dashboard.hoverEffectCaption": "Leyenda superpuesta",
  "dashboard.thumbnailPosition": "Posición de las miniaturas",
  "dashboard.thumbnailNavigation": "Desplazamiento de miniaturas",
  "dashboard.thumbnailNavigationHelp":
    "Cómo desplazan los clientes la tira de miniaturas cuando hay más de las que caben. El control sigue la posición de arriba: vertical junto a la imagen, horizontal encima o debajo.",
  "dashboard.thumbnailNavNone": "Barra del navegador",
  "dashboard.thumbnailNavArrows": "Flechas",
  "dashboard.thumbnailNavScrollbar": "Barra de desplazamiento",
  "dashboard.left": "Izquierda",
  "dashboard.right": "Derecha",
  "dashboard.top": "Arriba",
  "dashboard.bottom": "Abajo",
  "dashboard.thumbnailSize": "Tamaño de las miniaturas",
  "dashboard.small": "Pequeño",
  "dashboard.medium": "Mediano",
  "dashboard.default": "Predeterminado",
  "dashboard.large": "Grande",
  "dashboard.extraLarge": "Extra grande",
  "dashboard.maximum": "Máximo",
  "dashboard.syncVariantImages": "Cambiar imagen al cambiar de variante",
  "dashboard.hideThumbnails": "Ocultar miniaturas",
  "dashboard.hideZoomIcon": "Ocultar icono de zoom",
  "dashboard.zoomIconPosition": "Posición del icono de zoom",
  "dashboard.topLeft": "Arriba a la izquierda",
  "dashboard.topRight": "Arriba a la derecha",
  "dashboard.bottomLeft": "Abajo a la izquierda",
  "dashboard.bottomRight": "Abajo a la derecha",
  "dashboard.svgGroup": "Iconos SVG personalizados",
  "dashboard.previousArrowSvg": "SVG de la flecha anterior",
  "dashboard.nextArrowSvg": "SVG de la flecha siguiente",
  "dashboard.zoomIconSvg": "SVG del icono de zoom",
  "dashboard.addProducts": "Añadir productos",
  "dashboard.removeAll": "Eliminar todo",
  "dashboard.selectedProductsHeading": "Productos seleccionados ({count})",
  "dashboard.emptyStateText":
    "Aún no hay productos seleccionados. Elige productos para llevar el carrusel de la galería a sus páginas.",
  "dashboard.mappedVariantsLine": "Variantes asignadas: {mapped} / {total}",
  "dashboard.open": "Abrir",
  "dashboard.remove": "Eliminar",
  "dashboard.saveSettings": "Guardar ajustes",
  "dashboard.livePreview": "Vista previa en vivo",
  "dashboard.livePreviewCaption":
    "Refleja tus ajustes actuales de miniaturas e icono de zoom.",
  "dashboard.livePreviewDefaults":
    "Refleja tus opciones predeterminadas de miniaturas e icono de zoom. Los productos personalizados pueden diferir.",
  "dashboard.analyticsSection": "Analíticas de la galería",
  "dashboard.analyticsIntro":
    "Actividad de los compradores en tus galerías durante los últimos 30 días.",
  "dashboard.analyticsEmpty":
    "Aún no hay actividad. Los números aparecen cuando los compradores visitan tus páginas de producto.",
  "dashboard.analyticsLocked":
    "Las analíticas muestran cómo usan los compradores tus galerías: imágenes vistas, zooms y aperturas en pantalla completa. Disponible en el plan Enterprise.",
  "dashboard.analyticsUpgrade": "Cambiar a Enterprise",
  "dashboard.statGalleryViews": "Vistas de galería",
  "dashboard.statImageViews": "Imágenes vistas",
  "dashboard.statZooms": "Zooms",
  "dashboard.statLightbox": "Aperturas a pantalla completa",
  "dashboard.statGalleryViewsCount": "{count} vistas",
  "dashboard.breakdownTitle": "Desglose de actividad",
  "dashboard.topProducts": "Productos más vistos",
  "billing.featureAnalytics": "Analíticas de la galería",
  "billing.rowAnalytics": "Analíticas de la galería",
  "dashboard.themeSetup": "Configuración del tema",
  "dashboard.themeSetupText":
    "Añade el bloque de la app Nest Gallery a la plantilla de producto en el editor de temas. El bloque verifica estos ajustes y solo se muestra en los productos seleccionados.",
  "dashboard.toastProductsRemoved": "Productos eliminados",
  "dashboard.toastSettingsSaved": "Ajustes del carrusel guardados",
  "dashboard.toastPlanLimit": "Tu plan {plan} permite hasta {limit} productos.",

  "billing.breadcrumb": "Nest Gallery",
  "billing.pageTitle": "Facturación",
  "billing.gateHeading": "Elige un plan para continuar",
  "billing.gateBody":
    "Nest Gallery necesita un plan activo antes de que puedas configurar tus galerías. Elige un plan para desbloquear la app.",
  "billing.gateAction": "Ver planes",
  "billing.gateBadge": "Empezar",
  "billing.gatePopular": "Más popular",
  "billing.gatePerMonth": "/ mes",
  "billing.gateStartWith": "Empezar con {plan}",
  "billing.gateFooter":
    "Cancela cuando quieras desde tu panel de Shopify · Facturado en USD · Cobro seguro a través de Shopify",
  "billing.heroTagline":
    "Elige el plan que se ajuste a cuántos productos necesitan el carrusel de Nest Gallery.",
  "billing.choosePlan": "Elige un plan",
  "billing.currentPlanBadge": "Plan actual",
  "billing.mostPopular": "Más popular",
  "billing.perMonth": "/ mes",
  "billing.currentPlanButton": "Plan actual",
  "billing.chooseStarter": "Elegir Starter",
  "billing.choosePrefix": "Elegir",
  "billing.comparePlans": "Comparar planes",
  "billing.feature": "Función",
  "billing.rowProducts": "Productos",
  "billing.rowZoomGallery": "Galería de zoom",
  "billing.rowVariantMapping": "Asignación de imágenes por variante",
  "billing.rowCustomArrows": "Flechas e icono de zoom personalizados",
  "billing.rowPrioritySupport": "Soporte prioritario",
  "billing.featureUseUpTo5": "Úsalo en hasta 5 productos",
  "billing.featureProductSlider": "Carrusel de imágenes del producto",
  "billing.featureUseUpTo100": "Úsalo en hasta 100 productos",
  "billing.featureCustomArrows": "Flechas e icono de zoom personalizados",
  "billing.featureUseUnlimited": "Úsalo en productos ilimitados",
  "billing.featureEverythingBasic": "Todo lo del plan Basic",
  "billing.featureUnlimitedMapping":
    "Asignación de imágenes por variante ilimitada",
  "billing.free": "Gratis",
  "billing.toastStarterSelected": "Plan Starter seleccionado",
  "billing.toastInvalidPlan": "Selecciona un plan válido",

  "mapping.breadcrumb": "Nest Gallery",
  "mapping.heading": "Asignación de imágenes por variante",
  "mapping.intro":
    "Elige una variante y luego selecciona qué imágenes del producto deben aparecer en la galería de zoom para esa variante.",
  "mapping.imagesForVariant": "Imágenes para {variant}",
  "mapping.selectedVariant": "la variante seleccionada",
  "mapping.noImages": "No se encontraron imágenes del producto.",
  "mapping.addImages": "Añadir imágenes",
  "mapping.addImagesHelp":
    "Sube imágenes a este producto en Shopify. JPG, PNG, GIF o WEBP, hasta 20 MB cada una.",
  "mapping.toastUploaded": "{count} imagen(es) subida(s).",
  "mapping.toastUploadProcessing":
    "Shopify aún las está procesando; aparecerán aquí en unos segundos.",
  "mapping.toastUploadFailed": "Error al subir: {reason}",
  "mapping.toastUploadNoFiles": "Elige al menos una imagen para subir.",
  "mapping.uploadTooLarge": "{filename} supera los 20 MB.",
  "mapping.uploadBadType": "{filename} no es una imagen.",
  "mapping.uploadTooMany": "Sube como máximo 10 imágenes a la vez.",
  "mapping.addVideos": "Añadir videos",
  "mapping.addVideosHelp":
    "Sube videos a este producto en Shopify. MP4, MOV o WebM, hasta 1 GB y 10 minutos cada uno. Los videos se reproducen cuando el cliente abre la galería.",
  "mapping.addExternalVideo": "Añadir enlace de video",
  "mapping.videoTooLong": "{filename} dura más de 10 minutos, el límite de Shopify.",
  "mapping.externalVideoLabel": "URL de YouTube o Vimeo",
  "mapping.externalVideoHelp":
    "Inserta el video sin subirlo. Solo se admiten enlaces de YouTube y Vimeo.",
  "mapping.externalVideoInvalid": "Introduce un enlace de YouTube o Vimeo.",
  "mapping.videoTooLarge": "{filename} supera 1 GB.",
  "mapping.videoBadType": "{filename} no es un video MP4 o MOV.",
  "mapping.videoTooMany": "Sube como máximo 5 videos a la vez.",
  "mapping.videoBadUrl":
    "Algunos videos no se pudieron añadir porque no se subieron a Shopify.",
  "mapping.videoNoTarget": "Shopify no devolvió un espacio de subida.",
  "mapping.videoUploadProgress": "Subiendo… {percent}%",
  "mapping.videoProcessing":
    "Shopify está procesando el video. Aparecerá aquí cuando termine la codificación, lo que puede tardar unos minutos.",
  "mapping.videoBadge": "Video",
  "mapping.toastVideosAttached": "{count} video(s) añadido(s).",
  "mapping.videoProcessingBadge": "Procesando",
  "mapping.videoFailedBadge": "Error",
  "mapping.mediaPending": "La vista previa aún no está lista",
  "mapping.deleteMedia": "Quitar de este producto",
  "mapping.confirmDeleteHeading": "¿Quitar este archivo?",
  "mapping.confirmDeleteBody":
    "{media} se quitará de la galería de este producto y de cualquier variante que lo use. El archivo permanece en Contenido → Archivos, así que puedes volver a añadirlo más adelante.",
  "mapping.confirmDeleteFallbackName": "Este archivo",
  "mapping.confirmDeleteButton": "Quitar",
  "mapping.toastMediaDeleted": "Archivo quitado.",
  "mapping.toastMediaDeleteFailed": "No se pudo quitar el archivo: {reason}",
  "mapping.mediaErrorUnknown":
    "Shopify no pudo procesar este archivo. Intenta subirlo de nuevo.",

  "mediaError.DUPLICATE_FILENAME_ERROR":
    "Ya existe un archivo con este nombre. Cámbiale el nombre y súbelo de nuevo.",
  "mediaError.EXTERNAL_VIDEO_EMBED_DISABLED":
    "El propietario de este video ha desactivado la inserción. Usa otro video o permite la inserción en sus ajustes.",
  "mediaError.EXTERNAL_VIDEO_EMBED_NOT_FOUND_OR_TRANSCODING":
    "No se encontró el video o todavía se está procesando en YouTube o Vimeo. Inténtalo en unos minutos.",
  "mediaError.EXTERNAL_VIDEO_INVALID_ASPECT_RATIO":
    "La relación de aspecto de este video no es compatible. Vuelve a subirlo a YouTube o Vimeo con una relación estándar.",
  "mediaError.EXTERNAL_VIDEO_NOT_FOUND":
    "No se encontró ningún video en ese enlace. Comprueba la URL e inténtalo de nuevo.",
  "mediaError.EXTERNAL_VIDEO_UNLISTED":
    "Este video es privado o no está listado. Hazlo público y añádelo de nuevo.",
  "mediaError.FILE_STORAGE_LIMIT_EXCEEDED":
    "Tu tienda se ha quedado sin almacenamiento. Elimina archivos en Contenido → Archivos e inténtalo de nuevo.",
  "mediaError.IMAGE_DOWNLOAD_FAILURE":
    "Shopify no pudo descargar esta imagen. Intenta subirla de nuevo.",
  "mediaError.IMAGE_PROCESSING_FAILURE":
    "Shopify no pudo procesar esta imagen. Vuelve a guardarla en otro editor y súbela de nuevo.",
  "mediaError.INVALID_IMAGE_ASPECT_RATIO":
    "La relación de aspecto de esta imagen no es compatible. Recórtala y súbela de nuevo.",
  "mediaError.INVALID_IMAGE_FILE_SIZE":
    "Esta imagen es demasiado grande. Comprímela y súbela de nuevo.",
  "mediaError.INVALID_IMAGE_RESOLUTION":
    "La resolución de esta imagen supera el límite de Shopify. Redúcela y súbela de nuevo.",
  "mediaError.INVALID_SIGNED_URL":
    "El enlace de subida caducó antes de terminar. Sube el archivo de nuevo.",
  "mediaError.MEDIA_TIMEOUT_ERROR":
    "Otro cambio sobre este archivo seguía en curso. Espera un momento e inténtalo de nuevo.",
  "mediaError.UNKNOWN": "Shopify no pudo procesar este archivo. Intenta subirlo de nuevo.",
  "mediaError.UNSUPPORTED_IMAGE_FILE_TYPE":
    "Este formato de imagen no es compatible. Usa JPG, PNG, GIF o WEBP.",
  "mediaError.VIDEO_INVALID_FILETYPE_ERROR":
    "Este formato de video no es compatible. Usa MP4 o MOV.",
  "mediaError.VIDEO_MAX_DURATION_ERROR":
    "Este video supera la duración permitida por Shopify. Recórtalo y súbelo de nuevo.",
  "mediaError.VIDEO_MAX_HEIGHT_ERROR":
    "Este video supera la altura permitida por Shopify. Redúcelo y súbelo de nuevo.",
  "mediaError.VIDEO_MAX_WIDTH_ERROR":
    "Este video supera el ancho permitido por Shopify. Redúcelo y súbelo de nuevo.",
  "mediaError.VIDEO_METADATA_READ_ERROR":
    "Shopify no pudo leer los datos de este video. Vuelve a exportarlo y súbelo de nuevo.",
  "mediaError.VIDEO_MIN_DURATION_ERROR":
    "Este video es demasiado corto. Usa un clip más largo y súbelo de nuevo.",
  "mediaError.VIDEO_MIN_HEIGHT_ERROR":
    "La altura de este video es insuficiente. Usa una resolución mayor y súbelo de nuevo.",
  "mediaError.VIDEO_MIN_WIDTH_ERROR":
    "Este video es demasiado estrecho. Usa una resolución mayor y súbelo de nuevo.",
  "mediaError.VIDEO_VALIDATION_ERROR":
    "Este video no pasó las comprobaciones de Shopify. Expórtalo como MP4 y súbelo de nuevo.",
  "mapping.reorderHandle": "Reordenar: posición {position} de {total}",
  "mapping.reorderHelp":
    "Arrastra el controlador de una miniatura para reordenar la galería, o enfócalo y usa las flechas del teclado. Este orden es el que ven los clientes en la tienda.",
  "mapping.addFromShopify": "Añadir desde Shopify",
  "mapping.pickerHeading": "Añadir imágenes desde Shopify",
  "mapping.pickerFiles": "Biblioteca de archivos",
  "mapping.pickerProducts": "Otros productos",
  "mapping.pickerSearch": "Buscar imágenes",
  "mapping.pickerEmpty": "No se encontraron imágenes.",
  "mapping.pickerLoadMore": "Cargar más",
  "mapping.pickerAdd": "Añadir seleccionadas",
  "mapping.pickerSelected": "{count} seleccionadas",
  "mapping.pickerCopyNote":
    "La imagen se copia en este producto. El original permanece donde está.",
  "mapping.pickerBadUrl":
    "Algunas imágenes no se pudieron añadir porque no son imágenes de Shopify.",
  "mapping.toastAttached": "{count} imagen(es) añadida(s).",
  "mapping.show": "Mostrar",
  "mapping.caption": "Leyenda",
  "mapping.captionHelp":
    "Se muestra en los estilos polaroid, tarjeta enriquecida y leyenda superpuesta. Se aplica a todas las variantes. Si está vacía se usa el texto alternativo de la imagen.",
  "mapping.variantsHeading": "Variantes",
  "mapping.noVariants": "No se encontraron variantes para este producto.",
  "mapping.mappedCount": "{count} asignadas",
  "mapping.unmapped": "Sin asignar",
  "mapping.saveMapping": "Guardar asignación",
  "mapping.toastSaved": "Asignación de imágenes guardada",
  "mapping.toastUpgrade": "Mejora tu plan para asignar este producto.",

  "settings.breadcrumb": "Nest Gallery",
  "settings.pageTitle": "Ajustes",
  "settings.heroTagline":
    "Opciones globales que se aplican a todos los productos que usan el carrusel de Nest Gallery.",
  "settings.generalGroup": "General",
  "settings.appEnabled": "Activar Nest Gallery en la tienda",
  "settings.appEnabledHelp":
    "Desactívalo para restaurar la galería propia de tu tema en todos los productos sin cambiar ningún otro ajuste.",
  "settings.statusLive": "Activo",
  "settings.statusPaused": "En pausa",
  "settings.defaultLanguage": "Idioma predeterminado",
  "settings.defaultLanguageHelp":
    "Se usa en las páginas de administración de la app cuando no se ha elegido un idioma en este navegador.",
  "settings.zoomGroup": "Zoom",
  "settings.zoomTrigger": "Activación del zoom",
  "settings.zoomTriggerHelp":
    "Con «Al hacer clic», el icono de la lupa activa y desactiva el zoom, y la galería a pantalla completa se abre haciendo clic en la imagen.",
  "settings.zoomTriggerHover": "Al pasar el cursor",
  "settings.zoomTriggerClick": "Al hacer clic",
  "settings.zoomTriggerOff": "Desactivado",
  "settings.zoomLevel": "Nivel de zoom",
  "settings.behaviourGroup": "Comportamiento de la galería",
  "settings.loopSlides": "Repetir en bucle",
  "settings.loopSlidesHelp": "Continuar de la última imagen a la primera.",
  "settings.hoverNavigation": "Cambiar de imagen al pasar el cursor",
  "settings.hoverNavigationHelp":
    "Al mantener el cursor en una mitad de la imagen se avanza por las imágenes; en la otra mitad se retrocede. Se detiene cuando el cursor sale de la imagen.",
  "settings.hoverNavigationDisabled":
    "No disponible mientras la activación del zoom sea «Al pasar el cursor»: ambos reaccionarían al mismo movimiento del ratón. Elige «Al hacer clic» o «Desactivado» para usarlo.",
  "settings.hoverSpeed": "Velocidad al pasar el cursor",
  "settings.hoverSpeedHelp":
    "Retardo entre imágenes al pasar el cursor, en milisegundos. Cuanto menor, más rápido.",
  "settings.hoverAxis": "Dirección del cursor",
  "settings.hoverAxisHelp":
    "Horizontal divide la imagen en izquierda y derecha: la mitad izquierda retrocede y la derecha avanza. Vertical la divide en arriba y abajo.",
  "settings.hoverAxisHorizontal": "Horizontal",
  "settings.hoverAxisVertical": "Vertical",
  "settings.hoverInvert": "Invertir la dirección del cursor",
  "settings.hoverInvertHelp":
    "Intercambia las dos mitades, de modo que la mitad que normalmente avanza pasa a retroceder.",
  "settings.keyboardNavigation": "Navegación con teclado",
  "settings.keyboardNavigationHelp":
    "Cambia de imagen con las teclas de flecha. Esc siempre cierra la galería de zoom.",
  "settings.transitionSpeed": "Velocidad de la transición",
  "settings.transitionSpeedHelp":
    "Cuánto dura el cambio entre imágenes. Se ignora cuando la transición es Ninguna. La navegación al pasar el cursor la acorta para ajustarse a su velocidad.",
  "settings.replaceThemeGallery": "Reemplazar la galería del tema",
  "settings.replaceThemeGalleryHelp":
    "Si está desactivado, Nest Gallery se muestra junto a la galería de tu tema en lugar de ocultarla.",
  "settings.performanceGroup": "Rendimiento",
  "settings.lazyLoadImages": "Carga diferida de miniaturas",
  "settings.lazyLoadImagesHelp":
    "Aplaza las miniaturas fuera de pantalla hasta que se necesiten. La imagen principal siempre se carga de inmediato.",
  "settings.appearanceGroup": "Apariencia",
  "settings.accentColor": "Color de acento",
  "settings.accentColorHelp":
    "Se usa para la miniatura activa y los controles, tanto en el carrusel como en la galería de zoom.",
  "settings.accentColorInvalid":
    "Introduce un color hexadecimal de seis dígitos, por ejemplo #111111.",
  "settings.saveSettings": "Guardar ajustes",
  "settings.resetGroup": "Restablecer",
  "settings.resetIntro":
    "Restaura todas las opciones de esta página a su valor predeterminado. Tus productos seleccionados y los ajustes del carrusel no se ven afectados.",
  "settings.resetButton": "Restablecer valores predeterminados",
  "settings.toastSaved": "Ajustes guardados",
  "settings.toastSaveFailed": "No se pudieron guardar los ajustes. Inténtalo de nuevo.",
  "settings.toastReset": "Ajustes restablecidos a los valores predeterminados",
  "settings.sliderOptionsMoved":
    "Las opciones de carrusel y zoom ahora están en la página Productos, donde se pueden definir por producto.",

  "help.breadcrumb": "Nest Gallery",
  "help.pageTitle": "Ayuda",
  "help.heroTagline":
    "Configura Nest Gallery, entiende cómo funciona y resuelve los problemas más comunes.",
  "help.yourSetup": "Tu configuración",
  "help.setupShop": "Tienda",
  "help.setupPlan": "Plan",
  "help.setupProducts": "Productos que usan el carrusel",
  "help.quickStart": "Inicio rápido",
  "help.step1Title": "Añade el bloque de la app a tu tema",
  "help.step1Text":
    "En el editor de temas, abre tu plantilla de producto y añade el bloque de la app del carrusel de Nest Gallery. El bloque lee tus ajustes y solo se muestra en los productos que selecciones.",
  "help.step2Title": "Selecciona tus productos",
  "help.step2Text":
    "En el Panel, elige los productos donde debe aparecer el carrusel. Los productos que no selecciones mantendrán la galería normal del tema.",
  "help.step3Title": "Asigna las imágenes por variante",
  "help.step3Text":
    "Abre un producto seleccionado y elige, para cada variante, qué imágenes del producto deben aparecer en la galería de zoom.",
  "help.step4Title": "Ajusta el aspecto y el comportamiento",
  "help.step4Text":
    "La posición y el tamaño de las miniaturas y los iconos personalizados están en el Panel. Las opciones globales como el zoom, el bucle y el color de acento están en la página de Ajustes.",
  "help.faq": "Preguntas frecuentes",
  "help.faq1Q": "¿Nest Gallery reemplazará la galería de mi tema?",
  "help.faq1A":
    "Sí. De forma predeterminada oculta la galería de producto de tu tema y se muestra en su lugar. Desactiva «Reemplazar la galería del tema» en Ajustes y se mostrarán ambas galerías.",
  "help.faq2Q": "¿Por qué faltan las miniaturas en algunos productos?",
  "help.faq2A":
    "Las miniaturas se ocultan automáticamente en los productos que solo tienen una variante predeterminada, y siempre que «Ocultar miniaturas» esté activado en el Panel.",
  "help.faq3Q": "¿Se admiten vídeos y modelos 3D?",
  "help.faq3A":
    "Todavía no. El carrusel solo muestra imágenes del producto; los vídeos y los modelos 3D se omiten.",
  "help.faq4Q": "Mi icono SVG personalizado no aparece. ¿Por qué?",
  "help.faq4A":
    "Los iconos personalizados se depuran por seguridad. El valor debe empezar por <svg y no puede contener una etiqueta script, un atributo de evento on… ni una URL javascript:. Cualquier otra cosa vuelve al icono predeterminado.",
  "help.faq5Q": "¿Qué pasa si supero el límite de productos de mi plan?",
  "help.faq5A":
    "Solo los primeros productos hasta tu límite siguen mostrando el carrusel. No se elimina nada, así que al mejorar el plan se restaura el resto de inmediato.",
  "help.faq6Q": "¿Qué pasa con mis datos si desinstalo la app?",
  "help.faq6A":
    "Todos los datos de Nest Gallery de tu tienda —productos seleccionados, asignación de imágenes por variante y ajustes— se eliminan al desinstalar la app.",
  "help.troubleshooting": "El carrusel no aparece",
  "help.troubleshoot1":
    "Comprueba que el bloque de la app del carrusel de Nest Gallery esté añadido a la plantilla de producto en el editor de temas.",
  "help.troubleshoot2":
    "Comprueba que el producto esté en la lista de seleccionados del Panel.",
  "help.troubleshoot3":
    "Comprueba que «Activar Nest Gallery en la tienda» esté activado en Ajustes.",
  "help.troubleshoot4":
    "Comprueba que estás en una página de producto: el bloque solo se muestra en la plantilla de producto.",
  "help.support": "¿Sigues con problemas?",
  "help.supportText":
    "Envíanos los datos de arriba junto con la URL del producto y lo revisaremos.",
  "help.supportEmail": "Escribir a soporte",
  "help.prioritySupportOn": "Tu plan Enterprise incluye soporte prioritario.",
  "help.prioritySupportOff": "Mejora a Enterprise para tener soporte prioritario.",
  "help.openSettings": "Abrir ajustes",
  "help.openDashboard": "Abrir el panel",
};

const it: Record<TranslationKey, string> = {
  "common.back": "Indietro",
  "common.cancel": "Annulla",
  "common.language": "Lingua",
  "nav.dashboard": "Pannello",
  "nav.products": "Prodotti",
  "nav.analytics": "Analisi",
  "analytics.pageTitle": "Analisi della galleria",
  "analytics.intro": "Come gli acquirenti usano le gallerie dei tuoi prodotti.",
  "analytics.rangeLabel": "Periodo",
  "analytics.range7": "Ultimi 7 giorni",
  "analytics.range30": "Ultimi 30 giorni",
  "analytics.range90": "Ultimi 90 giorni",
  "analytics.dailyChartTitle": "Visualizzazioni galleria al giorno",
  "analytics.productTableHeading": "Per prodotto",
  "analytics.colProduct": "Prodotto",
  "analytics.noData": "Nessuna attività registrata in questo periodo.",
  "analytics.productRemoved": "Prodotto rimosso ({id})",
  "analytics.peakLabel": "picco {count}",
  "analytics.emptyHint":
    "Le statistiche compaiono quando gli acquirenti sfogliano le tue gallerie.",
  "dashboard.viewAnalytics": "Vedi analisi complete",
  "nav.billing": "Fatturazione",
  "nav.settings": "Impostazioni",
  "nav.help": "Aiuto",

  "products.pageTitle": "Prodotti",
  "products.heroTagline":
    "Scegli i prodotti che usano lo slider Nest Gallery e definisci il suo aspetto e comportamento.",
  "products.addProducts": "Aggiungi prodotti",
  "products.manageProducts": "Gestisci prodotti",
  "products.saveProducts": "Salva prodotti",
  "products.badgeDefault": "Predefinito",
  "products.badgeDraft": "Bozza",
  "products.confirmDiscardHeading": "Eliminare la bozza?",
  "products.confirmDiscardBody":
    "Le modifiche non pubblicate di {product} andranno perse. Le opzioni pubblicate restano invariate.",
  "products.toastDraftPublished": "Bozza pubblicata",
  "products.badgeCustom": "Personalizzato",
  "products.defaultsHeading": "Opzioni predefinite di slider e zoom",
  "products.defaultsIntro":
    "Si applicano a tutti i prodotti non personalizzati singolarmente.",
  "products.optionsHeading": "Opzioni di slider e zoom",
  "products.optionsIntro":
    "Definisci il comportamento dello slider e dello zoom per questo prodotto specifico.",
  "products.useShopDefaults": "Usa le opzioni predefinite",
  "products.useShopDefaultsHelp":
    "Deseleziona per dare a questo prodotto impostazioni proprie. Se selezionato, segue i valori predefiniti della pagina Prodotti, comprese le modifiche successive.",
  "products.editDefaults": "Modifica le opzioni predefinite",
  "products.toastProductsSaved": "Prodotti salvati",
  "products.toastDefaultsSaved": "Opzioni predefinite salvate",
  "products.toastOptionsSaved": "Opzioni del prodotto salvate",
  "products.saveAsDraft": "Salva come bozza",
  "products.publish": "Pubblica",
  "products.discardDraft": "Elimina bozza",
  "products.draftBannerHeading": "Modifiche non pubblicate",
  "products.draftBannerBody":
    "Queste opzioni sono salvate come bozza. Il tuo negozio continua a mostrare le opzioni pubblicate finché non le pubblichi.",
  "products.toastDraftSaved": "Bozza salvata",
  "products.toastDraftDiscarded": "Bozza eliminata",
  "products.notFoundHeading": "Prodotto non trovato",
  "products.notFoundBody":
    "Questo prodotto non è nel tuo elenco Nest Gallery. Potrebbe essere stato rimosso qui, eliminato in Shopify o essere fuori dal limite del tuo piano attuale.",
  "products.backToProducts": "Torna ai prodotti",
  "products.confirmRemoveHeading": "Rimuovere da Nest Gallery?",
  "products.confirmRemoveBody":
    "{product} non userà più lo slider Nest Gallery e le sue opzioni personalizzate e la mappatura delle immagini per variante andranno perse. Potrai aggiungerlo di nuovo in seguito, ma quelle impostazioni non torneranno.",
  "products.confirmRemoveAllBody":
    "Tutti i {count} prodotti smetteranno di usare lo slider Nest Gallery e le loro opzioni personalizzate e mappature delle immagini per variante andranno perse. L'operazione non può essere annullata.",
  "products.confirmRemoveButton": "Rimuovi",

  "dashboard.pageTitle": "Nest Gallery",
  "dashboard.selectProducts": "Seleziona prodotti",
  "dashboard.heroTitle": "Nest Gallery",
  "dashboard.heroHeadline": "Una galleria immagini raffinata per il tuo negozio",
  "dashboard.heroTagline":
    "Personalizza miniature, zoom e immagini per variante, prodotto per prodotto.",
  "dashboard.dashboardSection": "Pannello",
  "dashboard.selectedProducts": "Prodotti selezionati",
  "dashboard.currentPlan": "Piano attuale",
  "dashboard.manageBilling": "Gestisci fatturazione",
  "dashboard.mappedVariants": "Varianti mappate",
  "dashboard.zoomGallery": "Galleria zoom",
  "dashboard.enabled": "Attivo",
  "dashboard.hidden": "Nascosto",
  "dashboard.unlimited": "Illimitato",
  "dashboard.sliderSettings": "Impostazioni slider",
  "dashboard.sliderSettingsIntro":
    "Scegli i prodotti su cui deve apparire lo slider immagini del negozio. I prodotti non selezionati qui manterranno la galleria standard del tema.",
  "dashboard.layoutGroup": "Layout",
  "dashboard.imageTransition": "Transizione al clic",
  "dashboard.hoverTransition": "Transizione al passaggio del mouse",
  "dashboard.transitionNone": "Nessuna",
  "dashboard.transitionFade": "Dissolvenza",
  "dashboard.transitionSlide": "Scorrimento",
  "dashboard.transitionZoom": "Zoom",
  "dashboard.stageLayout": "Layout dell'immagine principale",
  "dashboard.stageLayoutSingle": "Immagine singola",
  "dashboard.stageLayoutCarousel": "Carosello",
  "dashboard.carouselPerView": "Immagini visibili",
  "dashboard.carouselNavigation": "Navigazione del carosello",
  "dashboard.carouselNavArrows": "Frecce",
  "dashboard.carouselNavSlider": "Barra sotto",
  "dashboard.carouselNavBoth": "Entrambe",
  "dashboard.transitionCarouselNote":
    "Non usata dal layout a carosello, che scorre invece di cambiare l'immagine.",
  "dashboard.thumbnailShape": "Forma delle miniature",
  "dashboard.shapeSquare": "Quadrato netto",
  "dashboard.shapeRounded": "Quadrato arrotondato",
  "dashboard.shapeCircle": "Circolare",
  "dashboard.shapePolaroid": "Polaroid",
  "dashboard.shapeCard": "Scheda ricca",
  "dashboard.thumbnailHoverEffect": "Effetto al passaggio del mouse",
  "dashboard.thumbnailHoverEffectHelp":
    "Polaroid e scheda ricca mostrano sempre la didascalia. Questo aggiunge un effetto in più.",
  "dashboard.hoverEffectLift": "Sollevamento e ombra",
  "dashboard.hoverEffectCaption": "Didascalia sovrapposta",
  "dashboard.thumbnailPosition": "Posizione miniature",
  "dashboard.thumbnailNavigation": "Scorrimento miniature",
  "dashboard.thumbnailNavigationHelp":
    "Come i clienti scorrono la striscia di miniature quando ce ne sono più di quante ne entrino. Il controllo segue la posizione sopra: verticale accanto all'immagine, orizzontale sopra o sotto.",
  "dashboard.thumbnailNavNone": "Barra del browser",
  "dashboard.thumbnailNavArrows": "Frecce",
  "dashboard.thumbnailNavScrollbar": "Barra di scorrimento",
  "dashboard.left": "Sinistra",
  "dashboard.right": "Destra",
  "dashboard.top": "In alto",
  "dashboard.bottom": "In basso",
  "dashboard.thumbnailSize": "Dimensione miniature",
  "dashboard.small": "Piccola",
  "dashboard.medium": "Media",
  "dashboard.default": "Predefinita",
  "dashboard.large": "Grande",
  "dashboard.extraLarge": "Molto grande",
  "dashboard.maximum": "Massima",
  "dashboard.syncVariantImages": "Cambia immagine al cambio di variante",
  "dashboard.hideThumbnails": "Nascondi miniature",
  "dashboard.hideZoomIcon": "Nascondi icona zoom",
  "dashboard.zoomIconPosition": "Posizione icona zoom",
  "dashboard.topLeft": "In alto a sinistra",
  "dashboard.topRight": "In alto a destra",
  "dashboard.bottomLeft": "In basso a sinistra",
  "dashboard.bottomRight": "In basso a destra",
  "dashboard.svgGroup": "Icone SVG personalizzate",
  "dashboard.previousArrowSvg": "SVG freccia precedente",
  "dashboard.nextArrowSvg": "SVG freccia successiva",
  "dashboard.zoomIconSvg": "SVG icona zoom",
  "dashboard.addProducts": "Aggiungi prodotti",
  "dashboard.removeAll": "Rimuovi tutti",
  "dashboard.selectedProductsHeading": "Prodotti selezionati ({count})",
  "dashboard.emptyStateText":
    "Nessun prodotto selezionato ancora. Scegli i prodotti per portare lo slider della galleria nelle loro pagine.",
  "dashboard.mappedVariantsLine": "Varianti mappate: {mapped} / {total}",
  "dashboard.open": "Apri",
  "dashboard.remove": "Rimuovi",
  "dashboard.saveSettings": "Salva impostazioni",
  "dashboard.livePreview": "Anteprima live",
  "dashboard.livePreviewCaption":
    "Riflette le tue impostazioni attuali di miniature e icona zoom.",
  "dashboard.livePreviewDefaults":
    "Riflette le tue opzioni predefinite di miniature e icona zoom. I prodotti personalizzati possono differire.",
  "dashboard.analyticsSection": "Analisi della galleria",
  "dashboard.analyticsIntro":
    "Attività degli acquirenti nelle tue gallerie negli ultimi 30 giorni.",
  "dashboard.analyticsEmpty":
    "Nessuna attività registrata. I numeri compaiono quando gli acquirenti visitano le pagine prodotto.",
  "dashboard.analyticsLocked":
    "Le analisi mostrano come gli acquirenti usano le gallerie: immagini sfogliate, zoom e aperture a schermo intero. Disponibili con il piano Enterprise.",
  "dashboard.analyticsUpgrade": "Passa a Enterprise",
  "dashboard.statGalleryViews": "Visualizzazioni galleria",
  "dashboard.statImageViews": "Immagini sfogliate",
  "dashboard.statZooms": "Zoom",
  "dashboard.statLightbox": "Aperture a schermo intero",
  "dashboard.statGalleryViewsCount": "{count} visualizzazioni",
  "dashboard.breakdownTitle": "Ripartizione delle attività",
  "dashboard.topProducts": "Prodotti più visti",
  "billing.featureAnalytics": "Analisi della galleria",
  "billing.rowAnalytics": "Analisi della galleria",
  "dashboard.themeSetup": "Configurazione tema",
  "dashboard.themeSetupText":
    "Aggiungi il blocco app Nest Gallery al template prodotto nell'editor del tema. Il blocco verifica queste impostazioni e viene mostrato solo sui prodotti selezionati.",
  "dashboard.toastProductsRemoved": "Prodotti rimossi",
  "dashboard.toastSettingsSaved": "Impostazioni slider salvate",
  "dashboard.toastPlanLimit": "Il tuo piano {plan} consente fino a {limit} prodotti.",

  "billing.breadcrumb": "Nest Gallery",
  "billing.pageTitle": "Fatturazione",
  "billing.gateHeading": "Scegli un piano per continuare",
  "billing.gateBody":
    "Nest Gallery ha bisogno di un piano attivo prima che tu possa configurare le tue gallerie. Scegli un piano per sbloccare l'app.",
  "billing.gateAction": "Vedi i piani",
  "billing.gateBadge": "Inizia",
  "billing.gatePopular": "Più popolare",
  "billing.gatePerMonth": "/ mese",
  "billing.gateStartWith": "Inizia con {plan}",
  "billing.gateFooter":
    "Annulla quando vuoi dal tuo admin Shopify · Fatturato in USD · Pagamento sicuro tramite Shopify",
  "billing.heroTagline":
    "Scegli il piano adatto al numero di prodotti che necessitano dello slider Nest Gallery.",
  "billing.choosePlan": "Scegli un piano",
  "billing.currentPlanBadge": "Piano attuale",
  "billing.mostPopular": "Più popolare",
  "billing.perMonth": "/ mese",
  "billing.currentPlanButton": "Piano attuale",
  "billing.chooseStarter": "Scegli Starter",
  "billing.choosePrefix": "Scegli",
  "billing.comparePlans": "Confronta i piani",
  "billing.feature": "Funzionalità",
  "billing.rowProducts": "Prodotti",
  "billing.rowZoomGallery": "Galleria zoom",
  "billing.rowVariantMapping": "Mappatura immagini per variante",
  "billing.rowCustomArrows": "Frecce e icona zoom personalizzate",
  "billing.rowPrioritySupport": "Supporto prioritario",
  "billing.featureUseUpTo5": "Utilizzabile su un massimo di 5 prodotti",
  "billing.featureProductSlider": "Slider immagini prodotto",
  "billing.featureUseUpTo100": "Utilizzabile su un massimo di 100 prodotti",
  "billing.featureCustomArrows": "Frecce e icona zoom personalizzate",
  "billing.featureUseUnlimited": "Utilizzabile su prodotti illimitati",
  "billing.featureEverythingBasic": "Tutto ciò che è incluso nel piano Basic",
  "billing.featureUnlimitedMapping":
    "Mappatura immagini per variante illimitata",
  "billing.free": "Gratuito",
  "billing.toastStarterSelected": "Piano Starter selezionato",
  "billing.toastInvalidPlan": "Seleziona un piano valido",

  "mapping.breadcrumb": "Nest Gallery",
  "mapping.heading": "Mappatura immagini per variante",
  "mapping.intro":
    "Scegli una variante, poi seleziona quali immagini del prodotto devono apparire nella galleria zoom per quella variante.",
  "mapping.imagesForVariant": "Immagini per {variant}",
  "mapping.selectedVariant": "la variante selezionata",
  "mapping.noImages": "Nessuna immagine del prodotto trovata.",
  "mapping.addImages": "Aggiungi immagini",
  "mapping.addImagesHelp":
    "Carica immagini su questo prodotto in Shopify. JPG, PNG, GIF o WEBP, fino a 20 MB ciascuna.",
  "mapping.toastUploaded": "{count} immagine/i caricata/e.",
  "mapping.toastUploadProcessing":
    "Shopify le sta ancora elaborando: compariranno qui tra qualche secondo.",
  "mapping.toastUploadFailed": "Caricamento non riuscito: {reason}",
  "mapping.toastUploadNoFiles": "Scegli almeno un'immagine da caricare.",
  "mapping.uploadTooLarge": "{filename} supera i 20 MB.",
  "mapping.uploadBadType": "{filename} non è un'immagine.",
  "mapping.uploadTooMany": "Carica al massimo 10 immagini alla volta.",
  "mapping.addVideos": "Aggiungi video",
  "mapping.addVideosHelp":
    "Carica video su questo prodotto in Shopify. MP4, MOV o WebM, fino a 1 GB e 10 minuti ciascuno. I video vengono riprodotti quando il cliente apre la galleria.",
  "mapping.addExternalVideo": "Aggiungi link video",
  "mapping.videoTooLong": "{filename} dura più di 10 minuti, il limite di Shopify.",
  "mapping.externalVideoLabel": "URL di YouTube o Vimeo",
  "mapping.externalVideoHelp":
    "Incorpora il video senza caricarlo. Sono supportati solo i link di YouTube e Vimeo.",
  "mapping.externalVideoInvalid": "Inserisci un link di YouTube o Vimeo.",
  "mapping.videoTooLarge": "{filename} supera 1 GB.",
  "mapping.videoBadType": "{filename} non è un video MP4 o MOV.",
  "mapping.videoTooMany": "Carica al massimo 5 video alla volta.",
  "mapping.videoBadUrl":
    "Alcuni video non sono stati aggiunti perché non sono stati caricati su Shopify.",
  "mapping.videoNoTarget": "Shopify non ha restituito uno spazio di caricamento.",
  "mapping.videoUploadProgress": "Caricamento… {percent}%",
  "mapping.videoProcessing":
    "Shopify sta elaborando il video. Apparirà qui al termine della codifica, che può richiedere qualche minuto.",
  "mapping.videoBadge": "Video",
  "mapping.toastVideosAttached": "{count} video aggiunto/i.",
  "mapping.videoProcessingBadge": "In elaborazione",
  "mapping.videoFailedBadge": "Non riuscito",
  "mapping.mediaPending": "Anteprima non ancora pronta",
  "mapping.deleteMedia": "Rimuovi da questo prodotto",
  "mapping.confirmDeleteHeading": "Rimuovere questo file?",
  "mapping.confirmDeleteBody":
    "{media} verrà rimosso dalla galleria di questo prodotto e da qualsiasi variante che lo utilizza. Il file resta in Contenuti → File, quindi potrai aggiungerlo di nuovo in seguito.",
  "mapping.confirmDeleteFallbackName": "Questo file",
  "mapping.confirmDeleteButton": "Rimuovi",
  "mapping.toastMediaDeleted": "File rimosso.",
  "mapping.toastMediaDeleteFailed": "Impossibile rimuovere il file: {reason}",
  "mapping.mediaErrorUnknown":
    "Shopify non è riuscito a elaborare questo file. Prova a caricarlo di nuovo.",

  "mediaError.DUPLICATE_FILENAME_ERROR":
    "Esiste già un file con questo nome. Rinominalo e caricalo di nuovo.",
  "mediaError.EXTERNAL_VIDEO_EMBED_DISABLED":
    "Il proprietario di questo video ha disattivato l'incorporamento. Usa un altro video o consentilo nelle sue impostazioni.",
  "mediaError.EXTERNAL_VIDEO_EMBED_NOT_FOUND_OR_TRANSCODING":
    "Il video non è stato trovato oppure è ancora in elaborazione su YouTube o Vimeo. Riprova tra poco.",
  "mediaError.EXTERNAL_VIDEO_INVALID_ASPECT_RATIO":
    "Le proporzioni di questo video non sono supportate. Ricaricalo su YouTube o Vimeo con proporzioni standard.",
  "mediaError.EXTERNAL_VIDEO_NOT_FOUND":
    "Nessun video trovato a quel link. Controlla l'URL e riprova.",
  "mediaError.EXTERNAL_VIDEO_UNLISTED":
    "Questo video è privato o non in elenco. Rendilo pubblico e aggiungilo di nuovo.",
  "mediaError.FILE_STORAGE_LIMIT_EXCEEDED":
    "Lo spazio file del tuo negozio è esaurito. Elimina alcuni file in Contenuti → File e riprova.",
  "mediaError.IMAGE_DOWNLOAD_FAILURE":
    "Shopify non è riuscito a scaricare questa immagine. Prova a caricarla di nuovo.",
  "mediaError.IMAGE_PROCESSING_FAILURE":
    "Shopify non è riuscito a elaborare questa immagine. Risalvala con un altro editor e caricala di nuovo.",
  "mediaError.INVALID_IMAGE_ASPECT_RATIO":
    "Le proporzioni di questa immagine non sono supportate. Ritagliala e caricala di nuovo.",
  "mediaError.INVALID_IMAGE_FILE_SIZE":
    "Questa immagine è troppo grande. Comprimila e caricala di nuovo.",
  "mediaError.INVALID_IMAGE_RESOLUTION":
    "La risoluzione di questa immagine supera il limite di Shopify. Riducila e caricala di nuovo.",
  "mediaError.INVALID_SIGNED_URL":
    "Il link di caricamento è scaduto prima del completamento. Carica di nuovo il file.",
  "mediaError.MEDIA_TIMEOUT_ERROR":
    "Un'altra modifica a questo file era ancora in corso. Attendi un momento e riprova.",
  "mediaError.UNKNOWN":
    "Shopify non è riuscito a elaborare questo file. Prova a caricarlo di nuovo.",
  "mediaError.UNSUPPORTED_IMAGE_FILE_TYPE":
    "Questo formato immagine non è supportato. Usa JPG, PNG, GIF o WEBP.",
  "mediaError.VIDEO_INVALID_FILETYPE_ERROR":
    "Questo formato video non è supportato. Usa MP4 o MOV.",
  "mediaError.VIDEO_MAX_DURATION_ERROR":
    "Questo video supera la durata consentita da Shopify. Accorcialo e caricalo di nuovo.",
  "mediaError.VIDEO_MAX_HEIGHT_ERROR":
    "Questo video supera l'altezza consentita da Shopify. Riducilo e caricalo di nuovo.",
  "mediaError.VIDEO_MAX_WIDTH_ERROR":
    "Questo video supera la larghezza consentita da Shopify. Riducilo e caricalo di nuovo.",
  "mediaError.VIDEO_METADATA_READ_ERROR":
    "Shopify non è riuscito a leggere i dati di questo video. Riesportalo e caricalo di nuovo.",
  "mediaError.VIDEO_MIN_DURATION_ERROR":
    "Questo video è troppo breve. Usa una clip più lunga e caricala di nuovo.",
  "mediaError.VIDEO_MIN_HEIGHT_ERROR":
    "L'altezza di questo video è insufficiente. Usa una risoluzione maggiore e caricalo di nuovo.",
  "mediaError.VIDEO_MIN_WIDTH_ERROR":
    "Questo video è troppo stretto. Usa una risoluzione maggiore e caricalo di nuovo.",
  "mediaError.VIDEO_VALIDATION_ERROR":
    "Questo video non ha superato i controlli di Shopify. Esportalo come MP4 e caricalo di nuovo.",
  "mapping.reorderHandle": "Riordina: posizione {position} di {total}",
  "mapping.reorderHelp":
    "Trascina la maniglia di una miniatura per riordinare la galleria, oppure selezionala e usa i tasti freccia. Questo è l'ordine che i clienti vedono sul negozio.",
  "mapping.addFromShopify": "Aggiungi da Shopify",
  "mapping.pickerHeading": "Aggiungi immagini da Shopify",
  "mapping.pickerFiles": "Libreria file",
  "mapping.pickerProducts": "Altri prodotti",
  "mapping.pickerSearch": "Cerca immagini",
  "mapping.pickerEmpty": "Nessuna immagine trovata.",
  "mapping.pickerLoadMore": "Carica altre",
  "mapping.pickerAdd": "Aggiungi selezionate",
  "mapping.pickerSelected": "{count} selezionate",
  "mapping.pickerCopyNote":
    "L'immagine viene copiata su questo prodotto. L'originale resta dov'è.",
  "mapping.pickerBadUrl":
    "Alcune immagini non sono state aggiunte perché non sono immagini di Shopify.",
  "mapping.toastAttached": "{count} immagine/i aggiunta/e.",
  "mapping.show": "Mostra",
  "mapping.caption": "Didascalia",
  "mapping.captionHelp":
    "Mostrata dagli stili polaroid, scheda ricca e didascalia sovrapposta. Vale per tutte le varianti. Se vuota viene usato il testo alternativo dell'immagine.",
  "mapping.variantsHeading": "Varianti",
  "mapping.noVariants": "Nessuna variante trovata per questo prodotto.",
  "mapping.mappedCount": "{count} mappate",
  "mapping.unmapped": "Non mappata",
  "mapping.saveMapping": "Salva mappatura",
  "mapping.toastSaved": "Mappatura immagini salvata",
  "mapping.toastUpgrade": "Aggiorna il tuo piano per mappare questo prodotto.",

  "settings.breadcrumb": "Nest Gallery",
  "settings.pageTitle": "Impostazioni",
  "settings.heroTagline":
    "Opzioni globali valide per tutti i prodotti che usano lo slider Nest Gallery.",
  "settings.generalGroup": "Generale",
  "settings.appEnabled": "Attiva Nest Gallery sul negozio",
  "settings.appEnabledHelp":
    "Disattiva questa opzione per ripristinare la galleria del tuo tema su tutti i prodotti senza modificare nessun'altra impostazione.",
  "settings.statusLive": "Attivo",
  "settings.statusPaused": "In pausa",
  "settings.defaultLanguage": "Lingua predefinita",
  "settings.defaultLanguageHelp":
    "Usata nelle pagine di amministrazione dell'app quando non è stata scelta una lingua in questo browser.",
  "settings.zoomGroup": "Zoom",
  "settings.zoomTrigger": "Attivazione dello zoom",
  "settings.zoomTriggerHelp":
    "Con «Al clic», l'icona della lente attiva e disattiva lo zoom, e la galleria a schermo intero si apre facendo clic sull'immagine.",
  "settings.zoomTriggerHover": "Al passaggio del mouse",
  "settings.zoomTriggerClick": "Al clic",
  "settings.zoomTriggerOff": "Disattivato",
  "settings.zoomLevel": "Livello di zoom",
  "settings.behaviourGroup": "Comportamento della galleria",
  "settings.loopSlides": "Scorrimento continuo",
  "settings.loopSlidesHelp": "Continua dall'ultima immagine alla prima.",
  "settings.hoverNavigation": "Cambia immagine al passaggio del mouse",
  "settings.hoverNavigationHelp":
    "Tenendo il cursore su una metà dell'immagine si avanza tra le immagini, sull'altra metà si torna indietro. Si ferma quando il cursore esce dall'immagine.",
  "settings.hoverNavigationDisabled":
    "Non disponibile finché l'attivazione dello zoom è «Al passaggio del mouse»: entrambi reagirebbero allo stesso movimento. Scegli «Al clic» o «Disattivato» per usarlo.",
  "settings.hoverSpeed": "Velocità al passaggio del mouse",
  "settings.hoverSpeedHelp":
    "Ritardo tra le immagini al passaggio del mouse, in millisecondi. Più basso è, più veloce.",
  "settings.hoverAxis": "Direzione del cursore",
  "settings.hoverAxisHelp":
    "Orizzontale divide l'immagine tra sinistra e destra: la metà sinistra torna indietro, la destra avanza. Verticale la divide tra alto e basso.",
  "settings.hoverAxisHorizontal": "Orizzontale",
  "settings.hoverAxisVertical": "Verticale",
  "settings.hoverInvert": "Inverti la direzione del cursore",
  "settings.hoverInvertHelp":
    "Scambia le due metà, così la metà che normalmente avanza torna indietro.",
  "settings.keyboardNavigation": "Navigazione da tastiera",
  "settings.keyboardNavigationHelp":
    "Cambia immagine con i tasti freccia. Esc chiude sempre la galleria zoom.",
  "settings.transitionSpeed": "Velocità della transizione",
  "settings.transitionSpeedHelp":
    "Quanto dura il cambio tra le immagini. Ignorato quando la transizione è Nessuna. La navigazione al passaggio del mouse la accorcia per adattarla alla propria velocità.",
  "settings.replaceThemeGallery": "Sostituisci la galleria del tema",
  "settings.replaceThemeGalleryHelp":
    "Se disattivata, Nest Gallery viene mostrato accanto alla galleria del tuo tema invece di nasconderla.",
  "settings.performanceGroup": "Prestazioni",
  "settings.lazyLoadImages": "Caricamento differito delle miniature",
  "settings.lazyLoadImagesHelp":
    "Rimanda le miniature fuori schermo finché non servono. L'immagine principale viene sempre caricata subito.",
  "settings.appearanceGroup": "Aspetto",
  "settings.accentColor": "Colore d'accento",
  "settings.accentColorHelp":
    "Usato per la miniatura attiva e i controlli, sia nello slider sia nella galleria zoom.",
  "settings.accentColorInvalid":
    "Inserisci un colore esadecimale a sei cifre, ad esempio #111111.",
  "settings.saveSettings": "Salva impostazioni",
  "settings.resetGroup": "Ripristino",
  "settings.resetIntro":
    "Riporta tutte le opzioni di questa pagina ai valori predefiniti. I prodotti selezionati e le impostazioni dello slider non vengono modificati.",
  "settings.resetButton": "Ripristina i valori predefiniti",
  "settings.toastSaved": "Impostazioni salvate",
  "settings.toastSaveFailed": "Impossibile salvare le impostazioni. Riprova.",
  "settings.toastReset": "Impostazioni ripristinate ai valori predefiniti",
  "settings.sliderOptionsMoved":
    "Le opzioni di slider e zoom si trovano ora nella pagina Prodotti, dove possono essere impostate per singolo prodotto.",

  "help.breadcrumb": "Nest Gallery",
  "help.pageTitle": "Aiuto",
  "help.heroTagline":
    "Configura Nest Gallery, scopri come si comporta e risolvi i problemi più comuni.",
  "help.yourSetup": "La tua configurazione",
  "help.setupShop": "Negozio",
  "help.setupPlan": "Piano",
  "help.setupProducts": "Prodotti che usano lo slider",
  "help.quickStart": "Guida rapida",
  "help.step1Title": "Aggiungi il blocco app al tuo tema",
  "help.step1Text":
    "Nell'editor del tema, apri il template prodotto e aggiungi il blocco app dello slider Nest Gallery. Il blocco legge le tue impostazioni e viene mostrato solo sui prodotti selezionati.",
  "help.step2Title": "Seleziona i tuoi prodotti",
  "help.step2Text":
    "Nel Pannello, scegli i prodotti su cui deve apparire lo slider. I prodotti non selezionati manterranno la galleria standard del tema.",
  "help.step3Title": "Mappa le immagini per variante",
  "help.step3Text":
    "Apri un prodotto selezionato e scegli, per ogni variante, quali immagini del prodotto devono apparire nella galleria zoom.",
  "help.step4Title": "Regola aspetto e comportamento",
  "help.step4Text":
    "Posizione e dimensione delle miniature e icone personalizzate si trovano nel Pannello. Le opzioni globali come zoom, scorrimento continuo e colore d'accento si trovano nella pagina Impostazioni.",
  "help.faq": "Domande frequenti",
  "help.faq1Q": "Nest Gallery sostituirà la galleria del mio tema?",
  "help.faq1A":
    "Sì. Per impostazione predefinita nasconde la galleria prodotto del tuo tema e viene mostrato al suo posto. Disattiva «Sostituisci la galleria del tema» nelle Impostazioni e verranno mostrate entrambe le gallerie.",
  "help.faq2Q": "Perché su alcuni prodotti mancano le miniature?",
  "help.faq2A":
    "Le miniature vengono nascoste automaticamente sui prodotti con una sola variante predefinita e ogni volta che «Nascondi miniature» è attivo nel Pannello.",
  "help.faq3Q": "Sono supportati video e modelli 3D?",
  "help.faq3A":
    "Non ancora. Lo slider mostra solo le immagini del prodotto; video e modelli 3D vengono ignorati.",
  "help.faq4Q": "La mia icona SVG personalizzata non compare. Perché?",
  "help.faq4A":
    "Le icone personalizzate vengono ripulite per motivi di sicurezza. Il valore deve iniziare con <svg e non può contenere un tag script, un attributo evento on… o un URL javascript:. In ogni altro caso viene usata l'icona predefinita.",
  "help.faq5Q": "Cosa succede se supero il limite di prodotti del mio piano?",
  "help.faq5A":
    "Solo i primi prodotti fino al tuo limite continuano a mostrare lo slider. Nulla viene eliminato, quindi passando a un piano superiore gli altri vengono ripristinati subito.",
  "help.faq6Q": "Cosa succede ai miei dati se disinstallo l'app?",
  "help.faq6A":
    "Tutti i dati Nest Gallery del tuo negozio — prodotti selezionati, mappatura immagini per variante e impostazioni — vengono eliminati alla disinstallazione dell'app.",
  "help.troubleshooting": "Lo slider non compare",
  "help.troubleshoot1":
    "Verifica che il blocco app dello slider Nest Gallery sia aggiunto al template prodotto nell'editor del tema.",
  "help.troubleshoot2":
    "Verifica che il prodotto sia nell'elenco dei selezionati nel Pannello.",
  "help.troubleshoot3":
    "Verifica che «Attiva Nest Gallery sul negozio» sia attivo nelle Impostazioni.",
  "help.troubleshoot4":
    "Verifica di essere su una pagina prodotto: il blocco viene mostrato solo nel template prodotto.",
  "help.support": "Hai ancora problemi?",
  "help.supportText":
    "Inviaci i dati qui sopra insieme all'URL del prodotto e daremo un'occhiata.",
  "help.supportEmail": "Contatta il supporto",
  "help.prioritySupportOn": "Il tuo piano Enterprise include il supporto prioritario.",
  "help.prioritySupportOff": "Passa a Enterprise per il supporto prioritario.",
  "help.openSettings": "Apri le impostazioni",
  "help.openDashboard": "Apri il pannello",
};

const de: Record<TranslationKey, string> = {
  "common.back": "Zurück",
  "common.cancel": "Abbrechen",
  "common.language": "Sprache",
  "nav.dashboard": "Dashboard",
  "nav.products": "Produkte",
  "nav.analytics": "Analysen",
  "analytics.pageTitle": "Galerie-Analysen",
  "analytics.intro": "Wie Besucher deine Produktgalerien nutzen.",
  "analytics.rangeLabel": "Zeitraum",
  "analytics.range7": "Letzte 7 Tage",
  "analytics.range30": "Letzte 30 Tage",
  "analytics.range90": "Letzte 90 Tage",
  "analytics.dailyChartTitle": "Galerie-Aufrufe pro Tag",
  "analytics.productTableHeading": "Nach Produkt",
  "analytics.colProduct": "Produkt",
  "analytics.noData": "Für diesen Zeitraum wurde noch keine Aktivität erfasst.",
  "analytics.productRemoved": "Entferntes Produkt ({id})",
  "analytics.peakLabel": "Spitze {count}",
  "analytics.emptyHint":
    "Statistiken erscheinen, sobald Besucher deine Galerien durchsehen.",
  "dashboard.viewAnalytics": "Vollständige Analysen ansehen",
  "nav.billing": "Abrechnung",
  "nav.settings": "Einstellungen",
  "nav.help": "Hilfe",

  "products.pageTitle": "Produkte",
  "products.heroTagline":
    "Wähle die Produkte mit dem Nest Gallery-Slider und lege fest, wie er aussieht und sich verhält.",
  "products.addProducts": "Produkte hinzufügen",
  "products.manageProducts": "Produkte verwalten",
  "products.saveProducts": "Produkte speichern",
  "products.badgeDefault": "Standard",
  "products.badgeDraft": "Entwurf",
  "products.confirmDiscardHeading": "Entwurf verwerfen?",
  "products.confirmDiscardBody":
    "Die nicht veröffentlichten Änderungen an {product} gehen verloren. Die veröffentlichten Optionen bleiben unverändert.",
  "products.toastDraftPublished": "Entwurf veröffentlicht",
  "products.badgeCustom": "Angepasst",
  "products.defaultsHeading": "Standardoptionen für Slider & Zoom",
  "products.defaultsIntro":
    "Gelten für alle Produkte, die nicht einzeln angepasst wurden.",
  "products.optionsHeading": "Slider- & Zoom-Optionen",
  "products.optionsIntro":
    "Lege fest, wie sich Slider und Zoom bei genau diesem Produkt verhalten.",
  "products.useShopDefaults": "Standardoptionen verwenden",
  "products.useShopDefaultsHelp":
    "Abwählen, um diesem Produkt eigene Einstellungen zu geben. Solange aktiviert, folgt es den Standardwerten der Produktseite – auch späteren Änderungen.",
  "products.editDefaults": "Standardoptionen bearbeiten",
  "products.toastProductsSaved": "Produkte gespeichert",
  "products.toastDefaultsSaved": "Standardoptionen gespeichert",
  "products.toastOptionsSaved": "Produktoptionen gespeichert",
  "products.saveAsDraft": "Als Entwurf speichern",
  "products.publish": "Veröffentlichen",
  "products.discardDraft": "Entwurf verwerfen",
  "products.draftBannerHeading": "Nicht veröffentlichte Änderungen",
  "products.draftBannerBody":
    "Diese Optionen sind als Entwurf gespeichert. Dein Shop zeigt weiterhin die veröffentlichten Optionen, bis du sie veröffentlichst.",
  "products.toastDraftSaved": "Entwurf gespeichert",
  "products.toastDraftDiscarded": "Entwurf verworfen",
  "products.notFoundHeading": "Produkt nicht gefunden",
  "products.notFoundBody":
    "Dieses Produkt ist nicht in deiner Nest Gallery-Liste. Möglicherweise wurde es hier entfernt, in Shopify gelöscht oder liegt außerhalb des Limits deines aktuellen Tarifs.",
  "products.backToProducts": "Zurück zu den Produkten",
  "products.confirmRemoveHeading": "Aus Nest Gallery entfernen?",
  "products.confirmRemoveBody":
    "{product} verwendet dann nicht mehr den Nest Gallery-Slider, und die eigenen Optionen sowie die Variantenzuordnung der Bilder gehen verloren. Du kannst es später wieder hinzufügen, diese Einstellungen kommen aber nicht zurück.",
  "products.confirmRemoveAllBody":
    "Alle {count} Produkte verwenden dann nicht mehr den Nest Gallery-Slider, und ihre eigenen Optionen sowie Variantenzuordnungen der Bilder gehen verloren. Das lässt sich nicht rückgängig machen.",
  "products.confirmRemoveButton": "Entfernen",

  "dashboard.pageTitle": "Nest Gallery",
  "dashboard.selectProducts": "Produkte auswählen",
  "dashboard.heroTitle": "Nest Gallery",
  "dashboard.heroHeadline": "Eine elegante Bildergalerie für deinen Shop",
  "dashboard.heroTagline":
    "Miniaturansichten, Zoom und Variantenbilder Produkt für Produkt anpassen.",
  "dashboard.dashboardSection": "Dashboard",
  "dashboard.selectedProducts": "Ausgewählte Produkte",
  "dashboard.currentPlan": "Aktueller Plan",
  "dashboard.manageBilling": "Abrechnung verwalten",
  "dashboard.mappedVariants": "Zugeordnete Varianten",
  "dashboard.zoomGallery": "Zoom-Galerie",
  "dashboard.enabled": "Aktiviert",
  "dashboard.hidden": "Ausgeblendet",
  "dashboard.unlimited": "Unbegrenzt",
  "dashboard.sliderSettings": "Slider-Einstellungen",
  "dashboard.sliderSettingsIntro":
    "Wähle die Produkte aus, auf denen der Bilder-Slider im Shop erscheinen soll. Nicht ausgewählte Produkte behalten die normale Theme-Galerie.",
  "dashboard.layoutGroup": "Layout",
  "dashboard.imageTransition": "Übergang beim Klicken",
  "dashboard.hoverTransition": "Übergang beim Überfahren",
  "dashboard.transitionNone": "Keiner",
  "dashboard.transitionFade": "Überblenden",
  "dashboard.transitionSlide": "Schieben",
  "dashboard.transitionZoom": "Zoom",
  "dashboard.stageLayout": "Layout des Hauptbilds",
  "dashboard.stageLayoutSingle": "Einzelbild",
  "dashboard.stageLayoutCarousel": "Karussell",
  "dashboard.carouselPerView": "Sichtbare Bilder",
  "dashboard.carouselNavigation": "Karussell-Navigation",
  "dashboard.carouselNavArrows": "Pfeile",
  "dashboard.carouselNavSlider": "Leiste darunter",
  "dashboard.carouselNavBoth": "Beides",
  "dashboard.transitionCarouselNote":
    "Wird vom Karussell-Layout nicht verwendet — es scrollt, statt das Bild zu wechseln.",
  "dashboard.thumbnailShape": "Form der Miniaturansichten",
  "dashboard.shapeSquare": "Scharfes Quadrat",
  "dashboard.shapeRounded": "Abgerundetes Quadrat",
  "dashboard.shapeCircle": "Rund",
  "dashboard.shapePolaroid": "Polaroid",
  "dashboard.shapeCard": "Rich Card",
  "dashboard.thumbnailHoverEffect": "Effekt beim Überfahren",
  "dashboard.thumbnailHoverEffectHelp":
    "Polaroid und Rich Card zeigen ihre Bildunterschrift immer. Dies fügt einen Effekt hinzu.",
  "dashboard.hoverEffectLift": "Anheben & Schatten",
  "dashboard.hoverEffectCaption": "Überlagerte Bildunterschrift",
  "dashboard.thumbnailPosition": "Position der Miniaturansichten",
  "dashboard.thumbnailNavigation": "Scrollen der Miniaturansichten",
  "dashboard.thumbnailNavigationHelp":
    "Wie Kundinnen und Kunden die Miniaturleiste scrollen, wenn mehr Bilder vorhanden sind als hineinpassen. Das Bedienelement richtet sich nach der Position oben: senkrecht neben dem Bild, waagerecht darüber oder darunter.",
  "dashboard.thumbnailNavNone": "Browser-Scrollleiste",
  "dashboard.thumbnailNavArrows": "Pfeile",
  "dashboard.thumbnailNavScrollbar": "Scrollleiste",
  "dashboard.left": "Links",
  "dashboard.right": "Rechts",
  "dashboard.top": "Oben",
  "dashboard.bottom": "Unten",
  "dashboard.thumbnailSize": "Größe der Miniaturansichten",
  "dashboard.small": "Klein",
  "dashboard.medium": "Mittel",
  "dashboard.default": "Standard",
  "dashboard.large": "Groß",
  "dashboard.extraLarge": "Extra groß",
  "dashboard.maximum": "Maximal",
  "dashboard.syncVariantImages": "Bild bei Variantenwechsel ändern",
  "dashboard.hideThumbnails": "Miniaturansichten ausblenden",
  "dashboard.hideZoomIcon": "Zoom-Symbol ausblenden",
  "dashboard.zoomIconPosition": "Position des Zoom-Symbols",
  "dashboard.topLeft": "Oben links",
  "dashboard.topRight": "Oben rechts",
  "dashboard.bottomLeft": "Unten links",
  "dashboard.bottomRight": "Unten rechts",
  "dashboard.svgGroup": "Benutzerdefinierte SVG-Symbole",
  "dashboard.previousArrowSvg": "SVG für Pfeil zurück",
  "dashboard.nextArrowSvg": "SVG für Pfeil weiter",
  "dashboard.zoomIconSvg": "SVG für Zoom-Symbol",
  "dashboard.addProducts": "Produkte hinzufügen",
  "dashboard.removeAll": "Alle entfernen",
  "dashboard.selectedProductsHeading": "Ausgewählte Produkte ({count})",
  "dashboard.emptyStateText":
    "Noch keine Produkte ausgewählt. Wähle Produkte aus, um den Galerie-Slider auf deren Seiten anzuzeigen.",
  "dashboard.mappedVariantsLine": "Zugeordnete Varianten: {mapped} / {total}",
  "dashboard.open": "Öffnen",
  "dashboard.remove": "Entfernen",
  "dashboard.saveSettings": "Einstellungen speichern",
  "dashboard.livePreview": "Live-Vorschau",
  "dashboard.livePreviewCaption":
    "Zeigt deine aktuellen Einstellungen für Miniaturansichten und Zoom-Symbol.",
  "dashboard.livePreviewDefaults":
    "Zeigt deine Standardoptionen für Miniaturansichten und Zoom-Symbol. Angepasste Produkte können abweichen.",
  "dashboard.analyticsSection": "Galerie-Analysen",
  "dashboard.analyticsIntro":
    "Aktivität der Kundinnen und Kunden in deinen Galerien der letzten 30 Tage.",
  "dashboard.analyticsEmpty":
    "Noch keine Aktivität erfasst. Zahlen erscheinen, sobald Besucher deine Produktseiten aufrufen.",
  "dashboard.analyticsLocked":
    "Galerie-Analysen zeigen, wie Besucher deine Galerien nutzen: durchgeblätterte Bilder, Zooms und Vollbild-Öffnungen. Verfügbar im Enterprise-Tarif.",
  "dashboard.analyticsUpgrade": "Auf Enterprise upgraden",
  "dashboard.statGalleryViews": "Galerie-Aufrufe",
  "dashboard.statImageViews": "Durchgeblätterte Bilder",
  "dashboard.statZooms": "Zooms",
  "dashboard.statLightbox": "Vollbild-Öffnungen",
  "dashboard.statGalleryViewsCount": "{count} Aufrufe",
  "dashboard.breakdownTitle": "Aktivitätsübersicht",
  "dashboard.topProducts": "Meistgesehene Produkte",
  "billing.featureAnalytics": "Galerie-Analysen",
  "billing.rowAnalytics": "Galerie-Analysen",
  "dashboard.themeSetup": "Theme-Einrichtung",
  "dashboard.themeSetupText":
    "Füge den Nest Gallery-App-Block im Theme-Editor zur Produktvorlage hinzu. Der Block prüft diese Einstellungen und wird nur bei ausgewählten Produkten angezeigt.",
  "dashboard.toastProductsRemoved": "Produkte entfernt",
  "dashboard.toastSettingsSaved": "Slider-Einstellungen gespeichert",
  "dashboard.toastPlanLimit": "Dein {plan}-Plan erlaubt bis zu {limit} Produkte.",

  "billing.breadcrumb": "Nest Gallery",
  "billing.pageTitle": "Abrechnung",
  "billing.gateHeading": "Wähle einen Tarif, um fortzufahren",
  "billing.gateBody":
    "Nest Gallery benötigt einen aktiven Tarif, bevor du deine Galerien einrichten kannst. Wähle einen Tarif, um die App freizuschalten.",
  "billing.gateAction": "Tarife ansehen",
  "billing.gateBadge": "Loslegen",
  "billing.gatePopular": "Am beliebtesten",
  "billing.gatePerMonth": "/ Monat",
  "billing.gateStartWith": "Mit {plan} starten",
  "billing.gateFooter":
    "Jederzeit im Shopify-Admin kündbar · Abrechnung in USD · Sichere Zahlung über Shopify",
  "billing.heroTagline":
    "Wähle den Plan, der zur Anzahl der Produkte mit Nest Gallery-Slider passt.",
  "billing.choosePlan": "Plan auswählen",
  "billing.currentPlanBadge": "Aktueller Plan",
  "billing.mostPopular": "Am beliebtesten",
  "billing.perMonth": "/ Monat",
  "billing.currentPlanButton": "Aktueller Plan",
  "billing.chooseStarter": "Starter wählen",
  "billing.choosePrefix": "Wählen",
  "billing.comparePlans": "Pläne vergleichen",
  "billing.feature": "Funktion",
  "billing.rowProducts": "Produkte",
  "billing.rowZoomGallery": "Zoom-Galerie",
  "billing.rowVariantMapping": "Bildzuordnung nach Variante",
  "billing.rowCustomArrows": "Benutzerdefinierte Pfeile & Zoom-Symbol",
  "billing.rowPrioritySupport": "Priorisierter Support",
  "billing.featureUseUpTo5": "Für bis zu 5 Produkte nutzbar",
  "billing.featureProductSlider": "Produktbilder-Slider",
  "billing.featureUseUpTo100": "Für bis zu 100 Produkte nutzbar",
  "billing.featureCustomArrows": "Benutzerdefinierte Pfeile und Zoom-Symbol",
  "billing.featureUseUnlimited": "Für unbegrenzt viele Produkte nutzbar",
  "billing.featureEverythingBasic": "Alles aus Basic",
  "billing.featureUnlimitedMapping":
    "Unbegrenzte Bildzuordnung nach Variante",
  "billing.free": "Kostenlos",
  "billing.toastStarterSelected": "Starter-Plan ausgewählt",
  "billing.toastInvalidPlan": "Wähle einen gültigen Plan",

  "mapping.breadcrumb": "Nest Gallery",
  "mapping.heading": "Bildzuordnung nach Variante",
  "mapping.intro":
    "Wähle eine Variante aus und lege dann fest, welche Produktbilder in der Zoom-Galerie für diese Variante erscheinen sollen.",
  "mapping.imagesForVariant": "Bilder für {variant}",
  "mapping.selectedVariant": "die ausgewählte Variante",
  "mapping.noImages": "Keine Produktbilder gefunden.",
  "mapping.addImages": "Bilder hinzufügen",
  "mapping.addImagesHelp":
    "Lade Bilder zu diesem Produkt in Shopify hoch. JPG, PNG, GIF oder WEBP, jeweils bis 20 MB.",
  "mapping.toastUploaded": "{count} Bild(er) hochgeladen.",
  "mapping.toastUploadProcessing":
    "Shopify verarbeitet sie noch – sie erscheinen hier in wenigen Sekunden.",
  "mapping.toastUploadFailed": "Hochladen fehlgeschlagen: {reason}",
  "mapping.toastUploadNoFiles": "Wähle mindestens ein Bild zum Hochladen aus.",
  "mapping.uploadTooLarge": "{filename} ist größer als 20 MB.",
  "mapping.uploadBadType": "{filename} ist kein Bild.",
  "mapping.uploadTooMany": "Lade höchstens 10 Bilder auf einmal hoch.",
  "mapping.addVideos": "Videos hinzufügen",
  "mapping.addVideosHelp":
    "Lade Videos zu diesem Produkt in Shopify hoch. MP4, MOV oder WebM, bis zu 1 GB und 10 Minuten pro Datei. Videos werden abgespielt, wenn Kunden die Galerie öffnen.",
  "mapping.addExternalVideo": "Video-Link hinzufügen",
  "mapping.videoTooLong": "{filename} ist länger als 10 Minuten, das Limit von Shopify.",
  "mapping.externalVideoLabel": "YouTube- oder Vimeo-URL",
  "mapping.externalVideoHelp":
    "Bettet das Video ein, ohne es hochzuladen. Es werden nur YouTube- und Vimeo-Links unterstützt.",
  "mapping.externalVideoInvalid": "Gib einen YouTube- oder Vimeo-Link ein.",
  "mapping.videoTooLarge": "{filename} ist größer als 1 GB.",
  "mapping.videoBadType": "{filename} ist kein MP4- oder MOV-Video.",
  "mapping.videoTooMany": "Lade höchstens 5 Videos auf einmal hoch.",
  "mapping.videoBadUrl":
    "Einige Videos konnten nicht hinzugefügt werden, weil sie nicht zu Shopify hochgeladen wurden.",
  "mapping.videoNoTarget": "Shopify hat keinen Upload-Platz zurückgegeben.",
  "mapping.videoUploadProgress": "Wird hochgeladen… {percent}%",
  "mapping.videoProcessing":
    "Shopify verarbeitet das Video. Es erscheint hier, sobald die Kodierung abgeschlossen ist — das kann einige Minuten dauern.",
  "mapping.videoBadge": "Video",
  "mapping.toastVideosAttached": "{count} Video(s) hinzugefügt.",
  "mapping.videoProcessingBadge": "Wird verarbeitet",
  "mapping.videoFailedBadge": "Fehlgeschlagen",
  "mapping.mediaPending": "Vorschau noch nicht bereit",
  "mapping.deleteMedia": "Aus diesem Produkt entfernen",
  "mapping.confirmDeleteHeading": "Diese Datei entfernen?",
  "mapping.confirmDeleteBody":
    "{media} wird aus der Galerie dieses Produkts entfernt und aus allen Varianten gelöscht, die sie verwenden. Die Datei bleibt unter Inhalte → Dateien, du kannst sie also später wieder hinzufügen.",
  "mapping.confirmDeleteFallbackName": "Diese Datei",
  "mapping.confirmDeleteButton": "Entfernen",
  "mapping.toastMediaDeleted": "Datei entfernt.",
  "mapping.toastMediaDeleteFailed": "Datei konnte nicht entfernt werden: {reason}",
  "mapping.mediaErrorUnknown":
    "Shopify konnte diese Datei nicht verarbeiten. Lade sie erneut hoch.",

  "mediaError.DUPLICATE_FILENAME_ERROR":
    "Eine Datei mit diesem Namen existiert bereits. Benenne sie um und lade sie erneut hoch.",
  "mediaError.EXTERNAL_VIDEO_EMBED_DISABLED":
    "Die Einbettung wurde für dieses Video deaktiviert. Nutze ein anderes Video oder erlaube die Einbettung in dessen Einstellungen.",
  "mediaError.EXTERNAL_VIDEO_EMBED_NOT_FOUND_OR_TRANSCODING":
    "Das Video wurde nicht gefunden oder wird bei YouTube oder Vimeo noch verarbeitet. Versuche es gleich noch einmal.",
  "mediaError.EXTERNAL_VIDEO_INVALID_ASPECT_RATIO":
    "Das Seitenverhältnis dieses Videos wird nicht unterstützt. Lade es mit einem Standardverhältnis erneut bei YouTube oder Vimeo hoch.",
  "mediaError.EXTERNAL_VIDEO_NOT_FOUND":
    "Unter diesem Link wurde kein Video gefunden. Prüfe die URL und versuche es erneut.",
  "mediaError.EXTERNAL_VIDEO_UNLISTED":
    "Dieses Video ist privat oder nicht gelistet. Stelle es öffentlich und füge es erneut hinzu.",
  "mediaError.FILE_STORAGE_LIMIT_EXCEEDED":
    "Der Dateispeicher deines Shops ist voll. Lösche Dateien unter Inhalte → Dateien und versuche es erneut.",
  "mediaError.IMAGE_DOWNLOAD_FAILURE":
    "Shopify konnte dieses Bild nicht herunterladen. Lade es erneut hoch.",
  "mediaError.IMAGE_PROCESSING_FAILURE":
    "Shopify konnte dieses Bild nicht verarbeiten. Speichere es in einem anderen Editor neu und lade es erneut hoch.",
  "mediaError.INVALID_IMAGE_ASPECT_RATIO":
    "Das Seitenverhältnis dieses Bildes wird nicht unterstützt. Schneide es zu und lade es erneut hoch.",
  "mediaError.INVALID_IMAGE_FILE_SIZE":
    "Dieses Bild ist zu groß. Komprimiere es und lade es erneut hoch.",
  "mediaError.INVALID_IMAGE_RESOLUTION":
    "Die Auflösung dieses Bildes überschreitet das Limit von Shopify. Verkleinere es und lade es erneut hoch.",
  "mediaError.INVALID_SIGNED_URL":
    "Der Upload-Link ist abgelaufen, bevor die Datei fertig war. Lade sie erneut hoch.",
  "mediaError.MEDIA_TIMEOUT_ERROR":
    "Eine andere Änderung an dieser Datei lief noch. Warte einen Moment und versuche es erneut.",
  "mediaError.UNKNOWN":
    "Shopify konnte diese Datei nicht verarbeiten. Lade sie erneut hoch.",
  "mediaError.UNSUPPORTED_IMAGE_FILE_TYPE":
    "Dieses Bildformat wird nicht unterstützt. Nutze JPG, PNG, GIF oder WEBP.",
  "mediaError.VIDEO_INVALID_FILETYPE_ERROR":
    "Dieses Videoformat wird nicht unterstützt. Nutze MP4 oder MOV.",
  "mediaError.VIDEO_MAX_DURATION_ERROR":
    "Dieses Video ist länger als von Shopify erlaubt. Kürze es und lade es erneut hoch.",
  "mediaError.VIDEO_MAX_HEIGHT_ERROR":
    "Dieses Video ist höher als von Shopify erlaubt. Verkleinere es und lade es erneut hoch.",
  "mediaError.VIDEO_MAX_WIDTH_ERROR":
    "Dieses Video ist breiter als von Shopify erlaubt. Verkleinere es und lade es erneut hoch.",
  "mediaError.VIDEO_METADATA_READ_ERROR":
    "Shopify konnte die Daten dieses Videos nicht lesen. Exportiere es neu und lade es erneut hoch.",
  "mediaError.VIDEO_MIN_DURATION_ERROR":
    "Dieses Video ist zu kurz. Nutze einen längeren Clip und lade ihn erneut hoch.",
  "mediaError.VIDEO_MIN_HEIGHT_ERROR":
    "Die Höhe dieses Videos reicht nicht aus. Nutze eine größere Auflösung und lade es erneut hoch.",
  "mediaError.VIDEO_MIN_WIDTH_ERROR":
    "Dieses Video ist zu schmal. Nutze eine größere Auflösung und lade es erneut hoch.",
  "mediaError.VIDEO_VALIDATION_ERROR":
    "Dieses Video hat die Prüfungen von Shopify nicht bestanden. Exportiere es als MP4 und lade es erneut hoch.",
  "mapping.reorderHandle": "Neu anordnen: Position {position} von {total}",
  "mapping.reorderHelp":
    "Ziehe den Griff einer Kachel, um die Galerie neu anzuordnen, oder wähle ihn aus und nutze die Pfeiltasten. Diese Reihenfolge sehen deine Kundinnen und Kunden im Shop.",
  "mapping.addFromShopify": "Aus Shopify hinzufügen",
  "mapping.pickerHeading": "Bilder aus Shopify hinzufügen",
  "mapping.pickerFiles": "Dateibibliothek",
  "mapping.pickerProducts": "Andere Produkte",
  "mapping.pickerSearch": "Bilder suchen",
  "mapping.pickerEmpty": "Keine Bilder gefunden.",
  "mapping.pickerLoadMore": "Mehr laden",
  "mapping.pickerAdd": "Ausgewählte hinzufügen",
  "mapping.pickerSelected": "{count} ausgewählt",
  "mapping.pickerCopyNote":
    "Das Bild wird auf dieses Produkt kopiert. Das Original bleibt, wo es ist.",
  "mapping.pickerBadUrl":
    "Einige Bilder konnten nicht hinzugefügt werden, da es keine Shopify-Bilder sind.",
  "mapping.toastAttached": "{count} Bild(er) hinzugefügt.",
  "mapping.show": "Anzeigen",
  "mapping.caption": "Bildunterschrift",
  "mapping.captionHelp":
    "Wird von den Stilen Polaroid, Rich Card und überlagerte Bildunterschrift angezeigt. Gilt für alle Varianten. Ohne Eingabe wird der Alt-Text des Bildes verwendet.",
  "mapping.variantsHeading": "Varianten",
  "mapping.noVariants": "Keine Varianten für dieses Produkt gefunden.",
  "mapping.mappedCount": "{count} zugeordnet",
  "mapping.unmapped": "Nicht zugeordnet",
  "mapping.saveMapping": "Zuordnung speichern",
  "mapping.toastSaved": "Bildzuordnung gespeichert",
  "mapping.toastUpgrade": "Aktualisiere deinen Plan, um dieses Produkt zuzuordnen.",

  "settings.breadcrumb": "Nest Gallery",
  "settings.pageTitle": "Einstellungen",
  "settings.heroTagline":
    "App-weite Optionen, die für alle Produkte mit dem Nest Gallery-Slider gelten.",
  "settings.generalGroup": "Allgemein",
  "settings.appEnabled": "Nest Gallery im Shop aktivieren",
  "settings.appEnabledHelp":
    "Deaktiviere dies, um bei allen Produkten die Galerie deines Themes wiederherzustellen, ohne andere Einstellungen zu ändern.",
  "settings.statusLive": "Aktiv",
  "settings.statusPaused": "Pausiert",
  "settings.defaultLanguage": "Standardsprache",
  "settings.defaultLanguageHelp":
    "Wird für die Admin-Seiten der App verwendet, wenn in diesem Browser keine Sprache gewählt wurde.",
  "settings.zoomGroup": "Zoom",
  "settings.zoomTrigger": "Zoom auslösen",
  "settings.zoomTriggerHelp":
    "Bei „Per Klick“ schaltet das Lupensymbol den Zoom ein und aus, und die Vollbildgalerie öffnet sich per Klick auf das Bild.",
  "settings.zoomTriggerHover": "Beim Überfahren",
  "settings.zoomTriggerClick": "Per Klick",
  "settings.zoomTriggerOff": "Aus",
  "settings.zoomLevel": "Zoomstufe",
  "settings.behaviourGroup": "Galerieverhalten",
  "settings.loopSlides": "Endlos durchblättern",
  "settings.loopSlidesHelp": "Vom letzten Bild zurück zum ersten springen.",
  "settings.hoverNavigation": "Bilder beim Überfahren wechseln",
  "settings.hoverNavigationHelp":
    "Bleibt der Zeiger auf der einen Bildhälfte, wird vorwärts durch die Bilder geblättert, auf der anderen Hälfte rückwärts. Stoppt, sobald der Zeiger das Bild verlässt.",
  "settings.hoverNavigationDisabled":
    "Nicht verfügbar, solange „Zoom auslösen“ auf „Beim Überfahren“ steht – beide würden auf dieselbe Mausbewegung reagieren. Wähle „Per Klick“ oder „Aus“, um dies zu nutzen.",
  "settings.hoverSpeed": "Geschwindigkeit beim Überfahren",
  "settings.hoverSpeedHelp":
    "Verzögerung zwischen den Bildern beim Überfahren, in Millisekunden. Kleiner ist schneller.",
  "settings.hoverAxis": "Richtung beim Überfahren",
  "settings.hoverAxisHelp":
    "Horizontal teilt das Bild in links und rechts – die linke Hälfte blättert zurück, die rechte vorwärts. Vertikal teilt es in oben und unten.",
  "settings.hoverAxisHorizontal": "Horizontal",
  "settings.hoverAxisVertical": "Vertikal",
  "settings.hoverInvert": "Richtung umkehren",
  "settings.hoverInvertHelp":
    "Vertauscht die beiden Hälften, sodass die Hälfte, die normalerweise vorwärts blättert, rückwärts blättert.",
  "settings.keyboardNavigation": "Tastaturnavigation",
  "settings.keyboardNavigationHelp":
    "Mit den Pfeiltasten zwischen Bildern wechseln. Esc schließt die Zoom-Galerie immer.",
  "settings.transitionSpeed": "Übergangsgeschwindigkeit",
  "settings.transitionSpeedHelp":
    "Wie lange der Bildwechsel dauert. Wird ignoriert, wenn der Übergang Keiner ist. Die Navigation beim Überfahren verkürzt ihn passend zur Hover-Geschwindigkeit.",
  "settings.replaceThemeGallery": "Theme-Galerie ersetzen",
  "settings.replaceThemeGalleryHelp":
    "Wenn deaktiviert, wird Nest Gallery neben der Galerie deines Themes angezeigt, statt sie auszublenden.",
  "settings.performanceGroup": "Performance",
  "settings.lazyLoadImages": "Miniaturansichten verzögert laden",
  "settings.lazyLoadImagesHelp":
    "Lädt Miniaturansichten außerhalb des sichtbaren Bereichs erst bei Bedarf. Das Hauptbild wird immer sofort geladen.",
  "settings.appearanceGroup": "Darstellung",
  "settings.accentColor": "Akzentfarbe",
  "settings.accentColorHelp":
    "Wird für die aktive Miniaturansicht und die Steuerelemente verwendet – im Slider und in der Zoom-Galerie.",
  "settings.accentColorInvalid":
    "Gib eine sechsstellige Hex-Farbe ein, zum Beispiel #111111.",
  "settings.saveSettings": "Einstellungen speichern",
  "settings.resetGroup": "Zurücksetzen",
  "settings.resetIntro":
    "Setzt alle Optionen auf dieser Seite auf den Standard zurück. Deine ausgewählten Produkte und die Slider-Einstellungen bleiben unverändert.",
  "settings.resetButton": "Auf Standard zurücksetzen",
  "settings.toastSaved": "Einstellungen gespeichert",
  "settings.toastSaveFailed": "Einstellungen konnten nicht gespeichert werden. Bitte versuche es erneut.",
  "settings.toastReset": "Einstellungen auf Standard zurückgesetzt",
  "settings.sliderOptionsMoved":
    "Slider- und Zoom-Optionen findest du jetzt auf der Produktseite, wo sie pro Produkt festgelegt werden können.",

  "help.breadcrumb": "Nest Gallery",
  "help.pageTitle": "Hilfe",
  "help.heroTagline":
    "Nest Gallery einrichten, das Verhalten verstehen und die häufigsten Probleme lösen.",
  "help.yourSetup": "Deine Einrichtung",
  "help.setupShop": "Shop",
  "help.setupPlan": "Plan",
  "help.setupProducts": "Produkte mit Slider",
  "help.quickStart": "Schnellstart",
  "help.step1Title": "App-Block zu deinem Theme hinzufügen",
  "help.step1Text":
    "Öffne im Theme-Editor deine Produktvorlage und füge den App-Block „Nest Gallery Produkt-Slider“ hinzu. Der Block liest deine Einstellungen und wird nur bei den ausgewählten Produkten angezeigt.",
  "help.step2Title": "Produkte auswählen",
  "help.step2Text":
    "Wähle im Dashboard die Produkte aus, auf denen der Slider erscheinen soll. Nicht ausgewählte Produkte behalten die normale Theme-Galerie.",
  "help.step3Title": "Variantenbilder zuordnen",
  "help.step3Text":
    "Öffne ein ausgewähltes Produkt und lege für jede Variante fest, welche Produktbilder in der Zoom-Galerie erscheinen sollen.",
  "help.step4Title": "Aussehen und Verhalten anpassen",
  "help.step4Text":
    "Position und Größe der Miniaturansichten sowie eigene Symbole findest du im Dashboard. App-weite Optionen wie Zoom, Endlosdurchlauf und Akzentfarbe findest du auf der Seite Einstellungen.",
  "help.faq": "Häufige Fragen",
  "help.faq1Q": "Ersetzt Nest Gallery die Galerie meines Themes?",
  "help.faq1A":
    "Ja. Standardmäßig wird die Produktgalerie deines Themes ausgeblendet und Nest Gallery an ihrer Stelle angezeigt. Deaktiviere „Theme-Galerie ersetzen“ in den Einstellungen, dann werden beide Galerien angezeigt.",
  "help.faq2Q": "Warum fehlen bei manchen Produkten die Miniaturansichten?",
  "help.faq2A":
    "Miniaturansichten werden bei Produkten mit nur einer Standardvariante automatisch ausgeblendet – und immer dann, wenn „Miniaturansichten ausblenden“ im Dashboard aktiviert ist.",
  "help.faq3Q": "Werden Videos und 3D-Modelle unterstützt?",
  "help.faq3A":
    "Noch nicht. Der Slider zeigt nur Produktbilder; Videos und 3D-Modelle werden übersprungen.",
  "help.faq4Q": "Mein eigenes SVG-Symbol wird nicht angezeigt. Warum?",
  "help.faq4A":
    "Eigene Symbole werden aus Sicherheitsgründen bereinigt. Der Wert muss mit <svg beginnen und darf kein script-Tag, kein on…-Event-Attribut und keine javascript:-URL enthalten. Andernfalls wird das Standardsymbol verwendet.",
  "help.faq5Q": "Was passiert, wenn ich das Produktlimit meines Plans überschreite?",
  "help.faq5A":
    "Nur die ersten Produkte bis zu deinem Limit zeigen den Slider weiterhin an. Es wird nichts gelöscht – nach einem Upgrade sind die übrigen sofort wieder da.",
  "help.faq6Q": "Was passiert mit meinen Daten, wenn ich die App deinstalliere?",
  "help.faq6A":
    "Alle Nest Gallery-Daten deines Shops – ausgewählte Produkte, Variantenbild-Zuordnung und Einstellungen – werden bei der Deinstallation gelöscht.",
  "help.troubleshooting": "Der Slider wird nicht angezeigt",
  "help.troubleshoot1":
    "Prüfe, ob der App-Block „Nest Gallery Produkt-Slider“ im Theme-Editor zur Produktvorlage hinzugefügt wurde.",
  "help.troubleshoot2":
    "Prüfe, ob das Produkt im Dashboard in der Auswahlliste steht.",
  "help.troubleshoot3":
    "Prüfe, ob „Nest Gallery im Shop aktivieren“ in den Einstellungen aktiv ist.",
  "help.troubleshoot4":
    "Prüfe, ob du auf einer Produktseite bist – der Block wird nur in der Produktvorlage angezeigt.",
  "help.support": "Immer noch ein Problem?",
  "help.supportText":
    "Schicke uns die Angaben von oben zusammen mit der Produkt-URL, dann sehen wir es uns an.",
  "help.supportEmail": "Support kontaktieren",
  "help.prioritySupportOn": "Dein Enterprise-Plan enthält priorisierten Support.",
  "help.prioritySupportOff": "Wechsle zu Enterprise für priorisierten Support.",
  "help.openSettings": "Einstellungen öffnen",
  "help.openDashboard": "Dashboard öffnen",
};

const fr: Record<TranslationKey, string> = {
  "common.back": "Retour",
  "common.cancel": "Annuler",
  "common.language": "Langue",
  "nav.dashboard": "Tableau de bord",
  "nav.products": "Produits",
  "nav.analytics": "Statistiques",
  "analytics.pageTitle": "Statistiques de la galerie",
  "analytics.intro": "Comment les acheteurs utilisent vos galeries produit.",
  "analytics.rangeLabel": "Période",
  "analytics.range7": "7 derniers jours",
  "analytics.range30": "30 derniers jours",
  "analytics.range90": "90 derniers jours",
  "analytics.dailyChartTitle": "Vues de la galerie par jour",
  "analytics.productTableHeading": "Par produit",
  "analytics.colProduct": "Produit",
  "analytics.noData": "Aucune activité enregistrée pour cette période.",
  "analytics.productRemoved": "Produit supprimé ({id})",
  "analytics.peakLabel": "pic {count}",
  "analytics.emptyHint":
    "Les statistiques apparaissent dès que les acheteurs parcourent vos galeries.",
  "dashboard.viewAnalytics": "Voir toutes les statistiques",
  "nav.billing": "Facturation",
  "nav.settings": "Paramètres",
  "nav.help": "Aide",

  "products.pageTitle": "Produits",
  "products.heroTagline":
    "Choisissez les produits qui utilisent le carrousel Nest Gallery et définissez son apparence et son comportement.",
  "products.addProducts": "Ajouter des produits",
  "products.manageProducts": "Gérer les produits",
  "products.saveProducts": "Enregistrer les produits",
  "products.badgeDefault": "Par défaut",
  "products.badgeDraft": "Brouillon",
  "products.confirmDiscardHeading": "Supprimer le brouillon ?",
  "products.confirmDiscardBody":
    "Les modifications non publiées de {product} seront perdues. Ses options publiées restent inchangées.",
  "products.toastDraftPublished": "Brouillon publié",
  "products.badgeCustom": "Personnalisé",
  "products.defaultsHeading": "Options par défaut du carrousel et du zoom",
  "products.defaultsIntro":
    "Elles s'appliquent à tous les produits qui n'ont pas été personnalisés individuellement.",
  "products.optionsHeading": "Options de carrousel et de zoom",
  "products.optionsIntro":
    "Définissez le comportement du carrousel et du zoom pour ce produit en particulier.",
  "products.useShopDefaults": "Utiliser les options par défaut",
  "products.useShopDefaultsHelp":
    "Décochez pour donner à ce produit ses propres réglages. Tant que la case est cochée, il suit les valeurs par défaut de la page Produits, y compris les modifications ultérieures.",
  "products.editDefaults": "Modifier les options par défaut",
  "products.toastProductsSaved": "Produits enregistrés",
  "products.toastDefaultsSaved": "Options par défaut enregistrées",
  "products.toastOptionsSaved": "Options du produit enregistrées",
  "products.saveAsDraft": "Enregistrer comme brouillon",
  "products.publish": "Publier",
  "products.discardDraft": "Supprimer le brouillon",
  "products.draftBannerHeading": "Modifications non publiées",
  "products.draftBannerBody":
    "Ces options sont enregistrées comme brouillon. Votre boutique affiche toujours les options publiées jusqu'à ce que vous les publiiez.",
  "products.toastDraftSaved": "Brouillon enregistré",
  "products.toastDraftDiscarded": "Brouillon supprimé",
  "products.notFoundHeading": "Produit introuvable",
  "products.notFoundBody":
    "Ce produit ne figure pas dans votre liste Nest Gallery. Il a peut-être été retiré ici, supprimé dans Shopify, ou il dépasse la limite de votre forfait actuel.",
  "products.backToProducts": "Retour aux produits",
  "products.confirmRemoveHeading": "Retirer de Nest Gallery ?",
  "products.confirmRemoveBody":
    "{product} n'utilisera plus le carrousel Nest Gallery, et ses options personnalisées ainsi que son association d'images par variante seront perdues. Vous pourrez l'ajouter à nouveau plus tard, mais ces réglages ne reviendront pas.",
  "products.confirmRemoveAllBody":
    "Les {count} produits cesseront d'utiliser le carrousel Nest Gallery, et leurs options personnalisées ainsi que leurs associations d'images par variante seront perdues. Cette action est irréversible.",
  "products.confirmRemoveButton": "Retirer",

  "dashboard.pageTitle": "Nest Gallery",
  "dashboard.selectProducts": "Sélectionner des produits",
  "dashboard.heroTitle": "Nest Gallery",
  "dashboard.heroHeadline": "Une galerie d'images raffinée pour votre boutique",
  "dashboard.heroTagline":
    "Personnalisez les vignettes, le zoom et les images par variante, produit par produit.",
  "dashboard.dashboardSection": "Tableau de bord",
  "dashboard.selectedProducts": "Produits sélectionnés",
  "dashboard.currentPlan": "Forfait actuel",
  "dashboard.manageBilling": "Gérer la facturation",
  "dashboard.mappedVariants": "Variantes associées",
  "dashboard.zoomGallery": "Galerie zoom",
  "dashboard.enabled": "Activé",
  "dashboard.hidden": "Masqué",
  "dashboard.unlimited": "Illimité",
  "dashboard.sliderSettings": "Paramètres du carrousel",
  "dashboard.sliderSettingsIntro":
    "Choisissez les produits sur lesquels le carrousel d'images de la boutique doit apparaître. Les produits non sélectionnés ici conserveront la galerie standard du thème.",
  "dashboard.layoutGroup": "Disposition",
  "dashboard.imageTransition": "Transition au clic",
  "dashboard.hoverTransition": "Transition au survol",
  "dashboard.transitionNone": "Aucune",
  "dashboard.transitionFade": "Fondu",
  "dashboard.transitionSlide": "Glissement",
  "dashboard.transitionZoom": "Zoom",
  "dashboard.stageLayout": "Disposition de l'image principale",
  "dashboard.stageLayoutSingle": "Image unique",
  "dashboard.stageLayoutCarousel": "Carrousel",
  "dashboard.carouselPerView": "Images visibles",
  "dashboard.carouselNavigation": "Navigation du carrousel",
  "dashboard.carouselNavArrows": "Flèches",
  "dashboard.carouselNavSlider": "Barre en dessous",
  "dashboard.carouselNavBoth": "Les deux",
  "dashboard.transitionCarouselNote":
    "Non utilisée par la disposition carrousel, qui défile au lieu de changer l'image.",
  "dashboard.thumbnailShape": "Forme des vignettes",
  "dashboard.shapeSquare": "Carré net",
  "dashboard.shapeRounded": "Carré arrondi",
  "dashboard.shapeCircle": "Circulaire",
  "dashboard.shapePolaroid": "Polaroid",
  "dashboard.shapeCard": "Carte enrichie",
  "dashboard.thumbnailHoverEffect": "Effet au survol",
  "dashboard.thumbnailHoverEffectHelp":
    "Polaroid et carte enrichie affichent toujours leur légende. Ceci ajoute un effet par-dessus.",
  "dashboard.hoverEffectLift": "Élévation et ombre",
  "dashboard.hoverEffectCaption": "Légende superposée",
  "dashboard.thumbnailPosition": "Position des vignettes",
  "dashboard.thumbnailNavigation": "Défilement des vignettes",
  "dashboard.thumbnailNavigationHelp":
    "Comment les clients font défiler la bande de vignettes lorsqu'il y en a plus que la place disponible. Le contrôle suit la position ci-dessus : vertical à côté de l'image, horizontal au-dessus ou en dessous.",
  "dashboard.thumbnailNavNone": "Barre du navigateur",
  "dashboard.thumbnailNavArrows": "Flèches",
  "dashboard.thumbnailNavScrollbar": "Barre de défilement",
  "dashboard.left": "Gauche",
  "dashboard.right": "Droite",
  "dashboard.top": "Haut",
  "dashboard.bottom": "Bas",
  "dashboard.thumbnailSize": "Taille des vignettes",
  "dashboard.small": "Petite",
  "dashboard.medium": "Moyenne",
  "dashboard.default": "Par défaut",
  "dashboard.large": "Grande",
  "dashboard.extraLarge": "Très grande",
  "dashboard.maximum": "Maximale",
  "dashboard.syncVariantImages": "Changer l'image lors du changement de variante",
  "dashboard.hideThumbnails": "Masquer les vignettes",
  "dashboard.hideZoomIcon": "Masquer l'icône de zoom",
  "dashboard.zoomIconPosition": "Position de l'icône de zoom",
  "dashboard.topLeft": "Haut gauche",
  "dashboard.topRight": "Haut droite",
  "dashboard.bottomLeft": "Bas gauche",
  "dashboard.bottomRight": "Bas droite",
  "dashboard.svgGroup": "Icônes SVG personnalisées",
  "dashboard.previousArrowSvg": "SVG de la flèche précédente",
  "dashboard.nextArrowSvg": "SVG de la flèche suivante",
  "dashboard.zoomIconSvg": "SVG de l'icône de zoom",
  "dashboard.addProducts": "Ajouter des produits",
  "dashboard.removeAll": "Tout supprimer",
  "dashboard.selectedProductsHeading": "Produits sélectionnés ({count})",
  "dashboard.emptyStateText":
    "Aucun produit sélectionné pour le moment. Choisissez des produits pour afficher le carrousel de la galerie sur leurs pages.",
  "dashboard.mappedVariantsLine": "Variantes associées : {mapped} / {total}",
  "dashboard.open": "Ouvrir",
  "dashboard.remove": "Supprimer",
  "dashboard.saveSettings": "Enregistrer les paramètres",
  "dashboard.livePreview": "Aperçu en direct",
  "dashboard.livePreviewCaption":
    "Reflète vos paramètres actuels de vignettes et d'icône de zoom.",
  "dashboard.livePreviewDefaults":
    "Reflète vos options par défaut de vignettes et d'icône de zoom. Les produits personnalisés peuvent différer.",
  "dashboard.analyticsSection": "Statistiques de la galerie",
  "dashboard.analyticsIntro":
    "Activité des acheteurs dans vos galeries au cours des 30 derniers jours.",
  "dashboard.analyticsEmpty":
    "Aucune activité enregistrée. Les chiffres apparaissent dès que des acheteurs visitent vos pages produit.",
  "dashboard.analyticsLocked":
    "Les statistiques montrent comment les acheteurs utilisent vos galeries : images parcourues, zooms et ouvertures en plein écran. Disponible avec le forfait Enterprise.",
  "dashboard.analyticsUpgrade": "Passer à Enterprise",
  "dashboard.statGalleryViews": "Vues de la galerie",
  "dashboard.statImageViews": "Images parcourues",
  "dashboard.statZooms": "Zooms",
  "dashboard.statLightbox": "Ouvertures plein écran",
  "dashboard.statGalleryViewsCount": "{count} vues",
  "dashboard.breakdownTitle": "Répartition de l'activité",
  "dashboard.topProducts": "Produits les plus vus",
  "billing.featureAnalytics": "Statistiques de la galerie",
  "billing.rowAnalytics": "Statistiques de la galerie",
  "dashboard.themeSetup": "Configuration du thème",
  "dashboard.themeSetupText":
    "Ajoutez le bloc d'application Nest Gallery au modèle de produit dans l'éditeur de thème. Le bloc vérifie ces paramètres et ne s'affiche que sur les produits sélectionnés.",
  "dashboard.toastProductsRemoved": "Produits supprimés",
  "dashboard.toastSettingsSaved": "Paramètres du carrousel enregistrés",
  "dashboard.toastPlanLimit":
    "Votre forfait {plan} autorise jusqu'à {limit} produits.",

  "billing.breadcrumb": "Nest Gallery",
  "billing.pageTitle": "Facturation",
  "billing.gateHeading": "Choisissez une formule pour continuer",
  "billing.gateBody":
    "Nest Gallery nécessite une formule active avant que vous puissiez configurer vos galeries. Choisissez une formule pour débloquer l'application.",
  "billing.gateAction": "Voir les formules",
  "billing.gateBadge": "Commencer",
  "billing.gatePopular": "Le plus choisi",
  "billing.gatePerMonth": "/ mois",
  "billing.gateStartWith": "Commencer avec {plan}",
  "billing.gateFooter":
    "Annulable à tout moment depuis votre admin Shopify · Facturé en USD · Paiement sécurisé via Shopify",
  "billing.heroTagline":
    "Choisissez le forfait adapté au nombre de produits nécessitant le carrousel Nest Gallery.",
  "billing.choosePlan": "Choisissez un forfait",
  "billing.currentPlanBadge": "Forfait actuel",
  "billing.mostPopular": "Le plus populaire",
  "billing.perMonth": "/ mois",
  "billing.currentPlanButton": "Forfait actuel",
  "billing.chooseStarter": "Choisir Starter",
  "billing.choosePrefix": "Choisir",
  "billing.comparePlans": "Comparer les forfaits",
  "billing.feature": "Fonctionnalité",
  "billing.rowProducts": "Produits",
  "billing.rowZoomGallery": "Galerie zoom",
  "billing.rowVariantMapping": "Association d'images par variante",
  "billing.rowCustomArrows": "Flèches et icône de zoom personnalisées",
  "billing.rowPrioritySupport": "Support prioritaire",
  "billing.featureUseUpTo5": "Utilisable sur 5 produits maximum",
  "billing.featureProductSlider": "Carrousel d'images produit",
  "billing.featureUseUpTo100": "Utilisable sur 100 produits maximum",
  "billing.featureCustomArrows": "Flèches et icône de zoom personnalisées",
  "billing.featureUseUnlimited": "Utilisable sur un nombre illimité de produits",
  "billing.featureEverythingBasic": "Tout ce qui est inclus dans Basic",
  "billing.featureUnlimitedMapping":
    "Association d'images par variante illimitée",
  "billing.free": "Gratuit",
  "billing.toastStarterSelected": "Forfait Starter sélectionné",
  "billing.toastInvalidPlan": "Sélectionnez un forfait valide",

  "mapping.breadcrumb": "Nest Gallery",
  "mapping.heading": "Association d'images par variante",
  "mapping.intro":
    "Choisissez une variante, puis sélectionnez les images du produit qui doivent apparaître dans la galerie zoom pour cette variante.",
  "mapping.imagesForVariant": "Images pour {variant}",
  "mapping.selectedVariant": "la variante sélectionnée",
  "mapping.noImages": "Aucune image de produit trouvée.",
  "mapping.addImages": "Ajouter des images",
  "mapping.addImagesHelp":
    "Téléversez des images vers ce produit dans Shopify. JPG, PNG, GIF ou WEBP, jusqu'à 20 Mo chacune.",
  "mapping.toastUploaded": "{count} image(s) téléversée(s).",
  "mapping.toastUploadProcessing":
    "Shopify les traite encore : elles apparaîtront ici dans quelques secondes.",
  "mapping.toastUploadFailed": "Échec du téléversement : {reason}",
  "mapping.toastUploadNoFiles": "Choisissez au moins une image à téléverser.",
  "mapping.uploadTooLarge": "{filename} dépasse 20 Mo.",
  "mapping.uploadBadType": "{filename} n'est pas une image.",
  "mapping.uploadTooMany": "Téléversez au maximum 10 images à la fois.",
  "mapping.addVideos": "Ajouter des vidéos",
  "mapping.addVideosHelp":
    "Téléversez des vidéos vers ce produit dans Shopify. MP4, MOV ou WebM, jusqu'à 1 Go et 10 minutes chacune. Les vidéos se lisent lorsque le client ouvre la galerie.",
  "mapping.addExternalVideo": "Ajouter un lien vidéo",
  "mapping.videoTooLong": "{filename} dure plus de 10 minutes, la limite de Shopify.",
  "mapping.externalVideoLabel": "URL YouTube ou Vimeo",
  "mapping.externalVideoHelp":
    "Intègre la vidéo sans la téléverser. Seuls les liens YouTube et Vimeo sont pris en charge.",
  "mapping.externalVideoInvalid": "Saisissez un lien YouTube ou Vimeo.",
  "mapping.videoTooLarge": "{filename} dépasse 1 Go.",
  "mapping.videoBadType": "{filename} n'est pas une vidéo MP4 ou MOV.",
  "mapping.videoTooMany": "Téléversez au maximum 5 vidéos à la fois.",
  "mapping.videoBadUrl":
    "Certaines vidéos n'ont pas pu être ajoutées car elles n'ont pas été téléversées vers Shopify.",
  "mapping.videoNoTarget": "Shopify n'a pas renvoyé d'emplacement de téléversement.",
  "mapping.videoUploadProgress": "Téléversement… {percent}%",
  "mapping.videoProcessing":
    "Shopify traite la vidéo. Elle apparaîtra ici une fois l'encodage terminé, ce qui peut prendre quelques minutes.",
  "mapping.videoBadge": "Vidéo",
  "mapping.toastVideosAttached": "{count} vidéo(s) ajoutée(s).",
  "mapping.videoProcessingBadge": "Traitement en cours",
  "mapping.videoFailedBadge": "Échec",
  "mapping.mediaPending": "Aperçu pas encore prêt",
  "mapping.deleteMedia": "Retirer de ce produit",
  "mapping.confirmDeleteHeading": "Retirer ce fichier ?",
  "mapping.confirmDeleteBody":
    "{media} sera retiré de la galerie de ce produit et de toute variante qui l'utilise. Le fichier reste dans Contenu → Fichiers, vous pourrez donc l'ajouter à nouveau plus tard.",
  "mapping.confirmDeleteFallbackName": "Ce fichier",
  "mapping.confirmDeleteButton": "Retirer",
  "mapping.toastMediaDeleted": "Fichier retiré.",
  "mapping.toastMediaDeleteFailed": "Impossible de retirer le fichier : {reason}",
  "mapping.mediaErrorUnknown":
    "Shopify n'a pas pu traiter ce fichier. Essayez de le téléverser à nouveau.",

  "mediaError.DUPLICATE_FILENAME_ERROR":
    "Un fichier portant ce nom existe déjà. Renommez-le et téléversez-le à nouveau.",
  "mediaError.EXTERNAL_VIDEO_EMBED_DISABLED":
    "Le propriétaire de cette vidéo a désactivé l'intégration. Utilisez une autre vidéo ou autorisez l'intégration dans ses paramètres.",
  "mediaError.EXTERNAL_VIDEO_EMBED_NOT_FOUND_OR_TRANSCODING":
    "La vidéo est introuvable ou encore en cours de traitement sur YouTube ou Vimeo. Réessayez dans un instant.",
  "mediaError.EXTERNAL_VIDEO_INVALID_ASPECT_RATIO":
    "Le format d'image de cette vidéo n'est pas pris en charge. Republiez-la sur YouTube ou Vimeo dans un format standard.",
  "mediaError.EXTERNAL_VIDEO_NOT_FOUND":
    "Aucune vidéo n'a été trouvée à ce lien. Vérifiez l'URL et réessayez.",
  "mediaError.EXTERNAL_VIDEO_UNLISTED":
    "Cette vidéo est privée ou non répertoriée. Rendez-la publique, puis ajoutez-la à nouveau.",
  "mediaError.FILE_STORAGE_LIMIT_EXCEEDED":
    "L'espace de stockage de votre boutique est saturé. Supprimez des fichiers dans Contenu → Fichiers, puis réessayez.",
  "mediaError.IMAGE_DOWNLOAD_FAILURE":
    "Shopify n'a pas pu télécharger cette image. Essayez de la téléverser à nouveau.",
  "mediaError.IMAGE_PROCESSING_FAILURE":
    "Shopify n'a pas pu traiter cette image. Réenregistrez-la dans un autre éditeur et téléversez-la à nouveau.",
  "mediaError.INVALID_IMAGE_ASPECT_RATIO":
    "Le format d'image de cette image n'est pas pris en charge. Recadrez-la et téléversez-la à nouveau.",
  "mediaError.INVALID_IMAGE_FILE_SIZE":
    "Cette image est trop volumineuse. Compressez-la et téléversez-la à nouveau.",
  "mediaError.INVALID_IMAGE_RESOLUTION":
    "La résolution de cette image dépasse la limite de Shopify. Réduisez-la et téléversez-la à nouveau.",
  "mediaError.INVALID_SIGNED_URL":
    "Le lien de téléversement a expiré avant la fin. Téléversez le fichier à nouveau.",
  "mediaError.MEDIA_TIMEOUT_ERROR":
    "Une autre modification de ce fichier était encore en cours. Patientez un instant et réessayez.",
  "mediaError.UNKNOWN":
    "Shopify n'a pas pu traiter ce fichier. Essayez de le téléverser à nouveau.",
  "mediaError.UNSUPPORTED_IMAGE_FILE_TYPE":
    "Ce format d'image n'est pas pris en charge. Utilisez JPG, PNG, GIF ou WEBP.",
  "mediaError.VIDEO_INVALID_FILETYPE_ERROR":
    "Ce format vidéo n'est pas pris en charge. Utilisez MP4 ou MOV.",
  "mediaError.VIDEO_MAX_DURATION_ERROR":
    "Cette vidéo dépasse la durée autorisée par Shopify. Raccourcissez-la et téléversez-la à nouveau.",
  "mediaError.VIDEO_MAX_HEIGHT_ERROR":
    "Cette vidéo dépasse la hauteur autorisée par Shopify. Réduisez-la et téléversez-la à nouveau.",
  "mediaError.VIDEO_MAX_WIDTH_ERROR":
    "Cette vidéo dépasse la largeur autorisée par Shopify. Réduisez-la et téléversez-la à nouveau.",
  "mediaError.VIDEO_METADATA_READ_ERROR":
    "Shopify n'a pas pu lire les informations de cette vidéo. Réexportez-la et téléversez-la à nouveau.",
  "mediaError.VIDEO_MIN_DURATION_ERROR":
    "Cette vidéo est trop courte. Utilisez un extrait plus long et téléversez-le à nouveau.",
  "mediaError.VIDEO_MIN_HEIGHT_ERROR":
    "La hauteur de cette vidéo est insuffisante. Utilisez une résolution supérieure et téléversez-la à nouveau.",
  "mediaError.VIDEO_MIN_WIDTH_ERROR":
    "Cette vidéo est trop étroite. Utilisez une résolution supérieure et téléversez-la à nouveau.",
  "mediaError.VIDEO_VALIDATION_ERROR":
    "Cette vidéo n'a pas passé les contrôles de Shopify. Exportez-la en MP4 et téléversez-la à nouveau.",
  "mapping.reorderHandle": "Réorganiser : position {position} sur {total}",
  "mapping.reorderHelp":
    "Faites glisser la poignée d'une vignette pour réorganiser la galerie, ou sélectionnez-la et utilisez les touches fléchées. C'est cet ordre que voient vos clients sur la boutique.",
  "mapping.addFromShopify": "Ajouter depuis Shopify",
  "mapping.pickerHeading": "Ajouter des images depuis Shopify",
  "mapping.pickerFiles": "Bibliothèque de fichiers",
  "mapping.pickerProducts": "Autres produits",
  "mapping.pickerSearch": "Rechercher des images",
  "mapping.pickerEmpty": "Aucune image trouvée.",
  "mapping.pickerLoadMore": "Charger plus",
  "mapping.pickerAdd": "Ajouter la sélection",
  "mapping.pickerSelected": "{count} sélectionnée(s)",
  "mapping.pickerCopyNote":
    "L'image est copiée sur ce produit. L'originale reste à sa place.",
  "mapping.pickerBadUrl":
    "Certaines images n'ont pas pu être ajoutées car ce ne sont pas des images Shopify.",
  "mapping.toastAttached": "{count} image(s) ajoutée(s).",
  "mapping.show": "Afficher",
  "mapping.caption": "Légende",
  "mapping.captionHelp":
    "Affichée par les styles polaroid, carte enrichie et légende superposée. S'applique à toutes les variantes. À défaut, le texte alternatif de l'image est utilisé.",
  "mapping.variantsHeading": "Variantes",
  "mapping.noVariants": "Aucune variante trouvée pour ce produit.",
  "mapping.mappedCount": "{count} associées",
  "mapping.unmapped": "Non associée",
  "mapping.saveMapping": "Enregistrer l'association",
  "mapping.toastSaved": "Association d'images enregistrée",
  "mapping.toastUpgrade": "Améliorez votre forfait pour associer ce produit.",

  "settings.breadcrumb": "Nest Gallery",
  "settings.pageTitle": "Paramètres",
  "settings.heroTagline":
    "Options globales qui s'appliquent à tous les produits utilisant le carrousel Nest Gallery.",
  "settings.generalGroup": "Général",
  "settings.appEnabled": "Activer Nest Gallery sur la boutique",
  "settings.appEnabledHelp":
    "Désactivez cette option pour rétablir la galerie de votre thème sur tous les produits, sans modifier aucun autre paramètre.",
  "settings.statusLive": "Actif",
  "settings.statusPaused": "En pause",
  "settings.defaultLanguage": "Langue par défaut",
  "settings.defaultLanguageHelp":
    "Utilisée pour les pages d'administration de l'application lorsqu'aucune langue n'a été choisie dans ce navigateur.",
  "settings.zoomGroup": "Zoom",
  "settings.zoomTrigger": "Déclenchement du zoom",
  "settings.zoomTriggerHelp":
    "Avec « Au clic », l'icône de loupe active et désactive le zoom, et la galerie plein écran s'ouvre en cliquant sur l'image.",
  "settings.zoomTriggerHover": "Au survol",
  "settings.zoomTriggerClick": "Au clic",
  "settings.zoomTriggerOff": "Désactivé",
  "settings.zoomLevel": "Niveau de zoom",
  "settings.behaviourGroup": "Comportement de la galerie",
  "settings.loopSlides": "Défilement en boucle",
  "settings.loopSlidesHelp": "Passer de la dernière image à la première.",
  "settings.hoverNavigation": "Changer d'image au survol",
  "settings.hoverNavigationHelp":
    "En laissant le curseur sur une moitié de l'image, les images défilent vers l'avant ; sur l'autre moitié, vers l'arrière. S'arrête dès que le curseur quitte l'image.",
  "settings.hoverNavigationDisabled":
    "Indisponible tant que le déclenchement du zoom est réglé sur « Au survol » : les deux réagiraient au même mouvement de souris. Choisissez « Au clic » ou « Désactivé » pour l'utiliser.",
  "settings.hoverSpeed": "Vitesse au survol",
  "settings.hoverSpeedHelp":
    "Délai entre les images au survol, en millisecondes. Plus la valeur est faible, plus c'est rapide.",
  "settings.hoverAxis": "Direction au survol",
  "settings.hoverAxisHelp":
    "Horizontal divise l'image entre gauche et droite : la moitié gauche recule, la droite avance. Vertical la divise entre haut et bas.",
  "settings.hoverAxisHorizontal": "Horizontal",
  "settings.hoverAxisVertical": "Vertical",
  "settings.hoverInvert": "Inverser la direction au survol",
  "settings.hoverInvertHelp":
    "Intervertit les deux moitiés : la moitié qui avance normalement recule à la place.",
  "settings.keyboardNavigation": "Navigation au clavier",
  "settings.keyboardNavigationHelp":
    "Changez d'image avec les touches fléchées. Échap ferme toujours la galerie zoom.",
  "settings.transitionSpeed": "Vitesse de la transition",
  "settings.transitionSpeedHelp":
    "Durée du changement entre les images. Ignoré lorsque la transition est Aucune. La navigation au survol la raccourcit pour s'adapter à sa vitesse.",
  "settings.replaceThemeGallery": "Remplacer la galerie du thème",
  "settings.replaceThemeGalleryHelp":
    "Si désactivé, Nest Gallery s'affiche à côté de la galerie de votre thème au lieu de la masquer.",
  "settings.performanceGroup": "Performance",
  "settings.lazyLoadImages": "Chargement différé des vignettes",
  "settings.lazyLoadImagesHelp":
    "Reporte le chargement des vignettes hors écran jusqu'à ce qu'elles soient nécessaires. L'image principale est toujours chargée immédiatement.",
  "settings.appearanceGroup": "Apparence",
  "settings.accentColor": "Couleur d'accentuation",
  "settings.accentColorHelp":
    "Utilisée pour la vignette active et les contrôles, dans le carrousel comme dans la galerie zoom.",
  "settings.accentColorInvalid":
    "Saisissez une couleur hexadécimale à six chiffres, par exemple #111111.",
  "settings.saveSettings": "Enregistrer les paramètres",
  "settings.resetGroup": "Réinitialisation",
  "settings.resetIntro":
    "Rétablit toutes les options de cette page à leur valeur par défaut. Vos produits sélectionnés et les paramètres du carrousel ne sont pas affectés.",
  "settings.resetButton": "Rétablir les valeurs par défaut",
  "settings.toastSaved": "Paramètres enregistrés",
  "settings.toastSaveFailed": "Impossible d'enregistrer les paramètres. Veuillez réessayer.",
  "settings.toastReset": "Paramètres rétablis aux valeurs par défaut",
  "settings.sliderOptionsMoved":
    "Les options de carrousel et de zoom se trouvent désormais sur la page Produits, où elles peuvent être définies par produit.",

  "help.breadcrumb": "Nest Gallery",
  "help.pageTitle": "Aide",
  "help.heroTagline":
    "Configurez Nest Gallery, comprenez son fonctionnement et résolvez les problèmes les plus courants.",
  "help.yourSetup": "Votre configuration",
  "help.setupShop": "Boutique",
  "help.setupPlan": "Forfait",
  "help.setupProducts": "Produits utilisant le carrousel",
  "help.quickStart": "Démarrage rapide",
  "help.step1Title": "Ajoutez le bloc d'application à votre thème",
  "help.step1Text":
    "Dans l'éditeur de thème, ouvrez votre modèle de produit et ajoutez le bloc d'application du carrousel Nest Gallery. Le bloc lit vos paramètres et ne s'affiche que sur les produits sélectionnés.",
  "help.step2Title": "Sélectionnez vos produits",
  "help.step2Text":
    "Dans le tableau de bord, choisissez les produits sur lesquels le carrousel doit apparaître. Les produits non sélectionnés conservent la galerie standard du thème.",
  "help.step3Title": "Associez les images par variante",
  "help.step3Text":
    "Ouvrez un produit sélectionné et choisissez, pour chaque variante, les images du produit qui doivent apparaître dans la galerie zoom.",
  "help.step4Title": "Ajustez l'apparence et le comportement",
  "help.step4Text":
    "La position et la taille des vignettes ainsi que les icônes personnalisées se trouvent dans le tableau de bord. Les options globales telles que le zoom, la boucle et la couleur d'accentuation se trouvent sur la page Paramètres.",
  "help.faq": "Questions fréquentes",
  "help.faq1Q": "Nest Gallery va-t-il remplacer la galerie de mon thème ?",
  "help.faq1A":
    "Oui. Par défaut, il masque la galerie produit de votre thème et s'affiche à sa place. Désactivez « Remplacer la galerie du thème » dans les Paramètres et les deux galeries seront affichées.",
  "help.faq2Q": "Pourquoi les vignettes sont-elles absentes sur certains produits ?",
  "help.faq2A":
    "Les vignettes sont masquées automatiquement sur les produits qui n'ont qu'une seule variante par défaut, et dès que « Masquer les vignettes » est activé dans le tableau de bord.",
  "help.faq3Q": "Les vidéos et les modèles 3D sont-ils pris en charge ?",
  "help.faq3A":
    "Pas encore. Le carrousel n'affiche que les images du produit ; les vidéos et les modèles 3D sont ignorés.",
  "help.faq4Q": "Mon icône SVG personnalisée ne s'affiche pas. Pourquoi ?",
  "help.faq4A":
    "Les icônes personnalisées sont nettoyées pour des raisons de sécurité. La valeur doit commencer par <svg et ne peut pas contenir de balise script, d'attribut d'événement on… ni d'URL javascript:. Dans tous les autres cas, l'icône par défaut est utilisée.",
  "help.faq5Q": "Que se passe-t-il si je dépasse la limite de produits de mon forfait ?",
  "help.faq5A":
    "Seuls les premiers produits, jusqu'à votre limite, continuent d'afficher le carrousel. Rien n'est supprimé : une montée en gamme rétablit les autres immédiatement.",
  "help.faq6Q": "Que deviennent mes données si je désinstalle l'application ?",
  "help.faq6A":
    "Toutes les données Nest Gallery de votre boutique — produits sélectionnés, association d'images par variante et paramètres — sont supprimées lors de la désinstallation.",
  "help.troubleshooting": "Le carrousel ne s'affiche pas",
  "help.troubleshoot1":
    "Vérifiez que le bloc d'application du carrousel Nest Gallery est bien ajouté au modèle de produit dans l'éditeur de thème.",
  "help.troubleshoot2":
    "Vérifiez que le produit figure dans la liste sélectionnée du tableau de bord.",
  "help.troubleshoot3":
    "Vérifiez que « Activer Nest Gallery sur la boutique » est activé dans les Paramètres.",
  "help.troubleshoot4":
    "Vérifiez que vous êtes sur une page produit : le bloc ne s'affiche que sur le modèle de produit.",
  "help.support": "Toujours bloqué ?",
  "help.supportText":
    "Envoyez-nous les informations ci-dessus avec l'URL du produit et nous y jetterons un œil.",
  "help.supportEmail": "Contacter le support",
  "help.prioritySupportOn": "Votre forfait Enterprise inclut le support prioritaire.",
  "help.prioritySupportOff": "Passez à Enterprise pour bénéficier du support prioritaire.",
  "help.openSettings": "Ouvrir les paramètres",
  "help.openDashboard": "Ouvrir le tableau de bord",
};

export const translations: Record<SupportedLocale, Record<TranslationKey, string>> = {
  en,
  es,
  it,
  de,
  fr,
};

type Vars = Record<string, string | number>;

const interpolate = (template: string, vars?: Vars) => {
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (result, [name, value]) => result.split(`{${name}}`).join(String(value)),
    template,
  );
};

export const translate = (
  locale: SupportedLocale,
  key: TranslationKey,
  vars?: Vars,
) => {
  const dict = translations[locale] ?? translations[DEFAULT_LOCALE];
  const template = dict[key] ?? translations[DEFAULT_LOCALE][key] ?? key;
  return interpolate(template, vars);
};
