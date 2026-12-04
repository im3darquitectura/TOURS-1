TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "rollOverOpacity": 0.8,
   "rollOverFontColor": "#FFFFFF",
   "fontColor": "#FFFFFF",
   "opacity": 0.4,
   "label": "Media",
   "backgroundColor": "#404040",
   "fontFamily": "Arial",
   "selectedBackgroundColor": "#202020",
   "rollOverBackgroundColor": "#000000",
   "selectedFontColor": "#FFFFFF",
   "id": "Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
   "class": "Menu",
   "children": [
    {
     "class": "MenuItem",
     "label": "01. 360 ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "class": "MenuItem",
     "label": "02. 360 SALA",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "03. 360 COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "04.  360 COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "05.  360 ESCALERAS",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "class": "MenuItem",
     "label": "06. 360 - TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "class": "MenuItem",
     "label": "07. 360 - BBQ",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "class": "MenuItem",
     "label": "08. 360 ALCOBA 2",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "class": "MenuItem",
     "label": "9. 360 TV - CASA PV",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "class": "MenuItem",
     "label": "10. 360 CORREDOR",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "class": "MenuItem",
     "label": "11. 360 ALCOBA PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    }
   ]
  },
  "id": "panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_123B3CC1_19D8_A9AF_4199_0967DB31527C",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3, this.camera_02A52E25_1A4B_68F7_41B7_3C3D9D8671CA); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 9.7,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -0.94
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_t.jpg",
  "class": "Panorama",
  "label": "01. 360 ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingTop": 0,
   "minHeight": 1,
   "paddingLeft": 0,
   "mode": "push",
   "width": "17.15%",
   "paddingRight": 0,
   "height": "76.75%",
   "minWidth": 1,
   "paddingBottom": 0,
   "maxWidth": 70,
   "maxHeight": 70,
   "transparencyActive": false,
   "cursor": "hand",
   "propagateClick": false,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "verticalAlign": "middle",
   "class": "IconButton",
   "horizontalAlign": "center",
   "borderSize": 0,
   "borderRadius": 0,
   "data": {
    "name": "IconButton8475"
   },
   "backgroundOpacity": 0,
   "shadow": false
  },
  "touchControlMode": "drag_acceleration",
  "id": "MainViewerPanoramaPlayer",
  "preloadEnabled": false,
  "class": "PanoramaPlayer",
  "displayPlaybackBar": true,
  "gyroscopeEnabled": true,
  "viewerArea": "this.MainViewer",
  "gyroscopeVerticalDraggingEnabled": false,
  "mouseControlMode": "drag_rotation"
 },
 {
  "id": "panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -29.96,
   "pitch": -0.8
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_120473B9_19D9_9FDF_41A3_C4B8212A4D00",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796, this.camera_0366001B_1A4B_78D2_41A9_B936415E8DD7); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 8.01,
        "yaw": -179.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 193,
           "width": 143,
           "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -1.32
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_120593B9_19D9_9FDF_41A7_422AD69E7071",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D, this.camera_037D3FF7_1A4B_6752_41B2_9F1F6966FEE4); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.52,
        "yaw": 121.5,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_0_HS_5_0.png"
          }
         ]
        },
        "pitch": -8.48
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_1205A3B9_19D9_9FDF_41A1_AF6C01BC433E",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C, this.camera_036B5009_1A4B_78BE_41B5_5FA16B10C9E4); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -0.09,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_0_HS_6_0.png"
          }
         ]
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_1205B3B9_19D9_9FDF_41A8_8C3A6F4626FC",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F, this.camera_0394D030_1A4B_78EE_41B3_6C43783E2818); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -86.01,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -2.2
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_t.jpg",
  "class": "Panorama",
  "label": "02. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.42,
   "pitch": -9.44
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_15DF5F96_19C9_A7D5_419A_7EA01EF97742",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3, this.camera_02FD5EB7_1A4B_69D3_4196_1BBFDCEC3F5A); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 78.79,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_15DF6F96_19C9_A7D5_41A8_B51AB1731369",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C, this.camera_02C92E6E_1A4B_6975_41B8_8593079F1712); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 51.91,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_0_HS_2_0.png"
          }
         ]
        },
        "pitch": 0.31
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_148906C7_1A39_99B2_41AE_D9180DAE466C",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2, this.camera_02DF2E4C_1A4B_68B5_41B6_230854B79CEA); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -86.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_0_HS_4_0.png"
          }
         ]
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_156F4196_1A38_9BD2_41A0_560E21D6AFEF",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292, this.camera_02C37E90_1A4B_69AD_4194_318D4BE6585E); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -43.55,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_0_HS_5_0.png"
          }
         ]
        },
        "pitch": -0.69
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_t.jpg",
  "class": "Panorama",
  "label": "03. 360 COMEDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -95.62,
   "pitch": -1.11
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15F4C657_19C9_9953_4197_CC03C53214B2",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_0A654BB2_1A49_AFED_4193_E3B422EC4EC8",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292, this.camera_0297ED7A_1A4B_6B52_41B1_29B57E51839D); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -0.09,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_155E6E60_1A49_696E_419C_5CDF6D43FB22",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F, this.camera_028F1D8D_1A4B_6BB6_41AD_B19347005776); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 83.06,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_0_HS_8_0.png"
          }
         ]
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_158A79DE_1A48_EB55_4197_2F796757E94B",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 55.43,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_0_HS_9_0.png"
          }
         ]
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15F4C657_19C9_9953_4197_CC03C53214B2_t.jpg",
  "class": "Panorama",
  "label": "04.  360 COCINA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15F4C657_19C9_9953_4197_CC03C53214B2_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -88.96,
   "pitch": -1.04
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_0A4114A8_1A48_99FD_41A8_EC8A15C8A10D",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3, this.camera_0286DDAE_1A4B_6BF5_41AA_BABDB72942CD); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 6.84,
        "yaw": 21.01,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_0_HS_6_0.png"
          }
         ]
        },
        "pitch": 25.94
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_0B373E7A_1A49_A952_41AF_E543F58C976B",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4, this.camera_02B02DE1_1A4B_6B6F_41A9_B09414F27490); this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.53,
        "yaw": 155.16,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -7.98
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_0B5D899C_1A48_ABD5_41AD_F220654E2DB5",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B, this.camera_02ABAE03_1A4B_68B3_419C_7A4C2D8DBCB1); this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.55,
        "yaw": 107.68,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_0_HS_8_0.png"
          }
         ]
        },
        "pitch": -6.72
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_t.jpg",
  "class": "Panorama",
  "label": "05.  360 ESCALERAS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 168.45,
   "pitch": -11.19
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_0B279CAD_1A4F_E9F7_41A4_6A151D7008A7",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F, this.camera_03397F8B_1A4B_67B3_41B0_A93839FA712D); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 44.62,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_0_HS_5_0.png"
          }
         ]
        },
        "pitch": 0.82
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_0BCD6FA3_1A4F_67F3_41B4_4859D35DC7CA",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292, this.camera_03327F9D_1A4B_67D7_41B9_7CAFB40E69CD); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 81.55,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_0_HS_6_0.png"
          }
         ]
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_0AFD146B_1A48_9972_41A1_514AB33EF5F2",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3, this.camera_032C2FA2_1A4B_67ED_41AC_FA75EA5D88D9); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 10.71,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -0.94
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_t.jpg",
  "class": "Panorama",
  "label": "06. 360 - TERRAZA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -175.98,
   "pitch": 6.17
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15F3375E_19C9_A755_41B5_EA083D6B8292",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_0B933E12_1A48_E8AD_41B1_3BCC02873F9B",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2, this.camera_03265FB2_1A4B_67ED_41B3_FC9C3F4C3541); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -4.61,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_08691E51_1A4B_E8AF_41B7_CA51DB41BBA1",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C, this.camera_03538FD3_1A4B_6752_41B6_0AD94DDA6370); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -77.97,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_08DA5023_1A48_98F3_419F_E5274172AB82",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F, this.camera_034E2FE5_1A4B_6776_41AE_F4A504198E14); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -43.81,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_0_HS_4_0.png"
          }
         ]
        },
        "pitch": -1.19
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_t.jpg",
  "class": "Panorama",
  "label": "07. 360 - BBQ",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 96.14,
   "pitch": 4.21
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_08172BD0_1A49_AFAD_41B7_D1749F2CEF50",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D, this.camera_030CCF6C_1A4B_6775_419E_B28D28474921); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.52,
        "yaw": 12.47,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -8.48
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_t.jpg",
  "class": "Panorama",
  "label": "08. 360 ALCOBA 2",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -176.66,
   "pitch": -1.18
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_0BD70D34_1A48_E8D5_41A4_A3E404D713DC",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B, this.camera_03121F4A_1A4B_68BD_41B6_2BE275BD45D3); this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.52,
        "yaw": -4.87,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -8.23
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_t.jpg",
  "class": "Panorama",
  "label": "9. 360 TV - CASA PV",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "class": "PanoramaCameraSequence"
  },
  "id": "panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 147.46,
   "pitch": -9.1
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_15892D13_19C9_68D3_41B0_4C816F513B6B",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_1586FD13_19C9_68D3_41A8_BD7B08D8676B",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D, this.camera_0318BF29_1A4B_68FF_4170_AA5C7EF231B9); this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.51,
        "yaw": -86.51,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -8.73
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_08C6B128_1A58_F8FE_418D_AF4A2B855A74",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D, this.camera_02F4AEE0_1A4B_696D_41B9_E3F876F30BDB); this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.56,
        "yaw": 67.74,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -6.22
       }
      ]
     },
     {
      "maps": [],
      "id": "overlay_097ECC6B_1A58_E973_41A8_DC8C5E37C9B4",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D, this.camera_02EEDEFE_1A4B_6955_4188_7861EFDD4DFF); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.56,
        "yaw": 92.86,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -5.72
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_t.jpg",
  "class": "Panorama",
  "label": "10. 360 CORREDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -58.09,
   "pitch": -8.96
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
  "id": "panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_t.jpg",
    "overlays": [
     {
      "maps": [],
      "id": "overlay_089A74EB_1A59_9973_41A3_8999DDD6F7EC",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B, this.camera_02939D68_1A4B_6B7E_418F_AEB9B7C85740); this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.57,
        "yaw": -15.67,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -4.96
       }
      ]
     }
    ],
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "class": "ImageResourceLevel",
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_t.jpg",
  "class": "Panorama",
  "label": "11. 360 ALCOBA PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 147.81,
   "pitch": -7.15
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796",
    "camera": "this.panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3",
    "camera": "this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F",
    "camera": "this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2",
    "camera": "this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D",
    "camera": "this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C",
    "camera": "this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292",
    "camera": "this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4",
    "camera": "this.panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D",
    "camera": "this.panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B",
    "camera": "this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D",
    "camera": "this.panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "media": "this.panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796",
    "camera": "this.panorama_123B0CC1_19D8_A9AF_41B1_34D22BCF0796_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3",
    "camera": "this.panorama_120453B8_19D9_9FDD_41B7_B3397482DCB3_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F",
    "camera": "this.panorama_15DF3F96_19C9_A7D5_419A_A1B89D54AC2F_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2",
    "camera": "this.panorama_15F4C657_19C9_9953_4197_CC03C53214B2_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D",
    "camera": "this.panorama_15DBF2C2_19CB_79AD_41A5_9C8E7074FB2D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C",
    "camera": "this.panorama_15FF89CD_19C8_EBB7_417D_A48B83674E0C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292",
    "camera": "this.panorama_15F3375E_19C9_A755_41B5_EA083D6B8292_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4",
    "camera": "this.panorama_15B7EFEF_19C8_E773_41B0_A4C6825605E4_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D",
    "camera": "this.panorama_156C563C_19C8_F8D6_41B3_C4F6173DC39D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B",
    "camera": "this.panorama_15892D13_19C9_68D3_41B0_4C816F513B6B_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 0)",
    "media": "this.panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D",
    "camera": "this.panorama_14E2D157_19C9_BB53_41A6_E4C99BA4EB5D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 "this.Menu_029ABD4D_1A4B_68B6_4188_C7110A5DBE15",
 {
  "id": "camera_02939D68_1A4B_6B7E_418F_AEB9B7C85740",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 93.49,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_0297ED7A_1A4B_6B52_41B1_29B57E51839D",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 175.39,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_028F1D8D_1A4B_6BB6_41AD_B19347005776",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 93.24,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_0286DDAE_1A4B_6BF5_41AA_BABDB72942CD",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -58.5,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02B02DE1_1A4B_6B6F_41A9_B09414F27490",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -167.53,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02ABAE03_1A4B_68B3_419C_7A4C2D8DBCB1",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -87.14,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02A52E25_1A4B_68F7_41B7_3C3D9D8671CA",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.24,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02DF2E4C_1A4B_68B5_41B6_230854B79CEA",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -96.94,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02C92E6E_1A4B_6975_41B8_8593079F1712",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -135.38,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02C37E90_1A4B_69AD_4194_318D4BE6585E",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 136.19,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02FD5EB7_1A4B_69D3_4196_1BBFDCEC3F5A",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 93.99,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "class": "PanoramaCameraSequence"
  },
  "id": "camera_02F4AEE0_1A4B_696D_41B9_E3F876F30BDB",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 175.13,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_02EEDEFE_1A4B_6955_4188_7861EFDD4DFF",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -72.32,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_0318BF29_1A4B_68FF_4170_AA5C7EF231B9",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 164.33,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_03121F4A_1A4B_68BD_41B6_2BE275BD45D3",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -112.26,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_030CCF6C_1A4B_6775_419E_B28D28474921",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -24.84,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_03397F8B_1A4B_67B3_41B0_A93839FA712D",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -128.09,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_03327F9D_1A4B_67D7_41B9_7CAFB40E69CD",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 102.03,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_032C2FA2_1A4B_67ED_41AC_FA75EA5D88D9",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 179.91,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_03265FB2_1A4B_67ED_41B3_FC9C3F4C3541",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 179.91,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_03538FD3_1A4B_6752_41B6_0AD94DDA6370",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -98.45,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_034E2FE5_1A4B_6776_41AE_F4A504198E14",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 136.45,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_037D3FF7_1A4B_6752_41B2_9F1F6966FEE4",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -158.99,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_036B5009_1A4B_78BE_41B5_5FA16B10C9E4",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -169.29,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_0366001B_1A4B_78D2_41A9_B936415E8DD7",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -170.3,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_0394D030_1A4B_78EE_41B3_6C43783E2818",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -101.21,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
  "height": 80,
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 160,
  "id": "photo_7A1D2634_714C_3CEE_41D0_EA423895C904",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "height": 800,
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "height": 800,
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "height": 2000,
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "height": 2000,
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "height": 2000,
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "height": 2000,
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C.jpg"
    }
   ]
  }
 }
], "children": [
 {
  "toolTipBackgroundColor": "#000000",
  "paddingLeft": 0,
  "playbackBarBorderRadius": 0,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "toolTipTextShadowVerticalLength": 0,
  "toolTipTextShadowBlurRadius": 3,
  "paddingRight": 0,
  "progressBarOpacity": 1,
  "progressBackgroundOpacity": 1,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "progressBottom": 0,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBorderColor": "#000000",
  "progressHeight": 10,
  "toolTipShadowBlurRadius": 3,
  "progressBorderRadius": 0,
  "progressBorderSize": 0,
  "playbackBarHeight": 10,
  "toolTipPaddingTop": 9,
  "playbackBarHeadWidth": 6,
  "toolTipTextShadowHorizontalLength": 0,
  "toolTipTextShadowColor": "#000000",
  "toolTipShadowColor": "#333333",
  "progressLeft": 0,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipOpacity": 0.7,
  "toolTipBorderColor": "#767676",
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressOpacity": 1,
  "playbackBarBorderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "transitionDuration": 500,
  "playbackBarLeft": 0,
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "progressBarBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "toolTipBorderRadius": 1,
  "paddingTop": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarHeadShadowBlurRadius": 3,
  "minHeight": 50,
  "width": "100%",
  "height": "100%",
  "minWidth": 100,
  "toolTipBorderSize": 0,
  "progressBackgroundColorDirection": "vertical",
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "playbackBarHeadHeight": 15,
  "toolTipDisplayTime": 600,
  "paddingBottom": 0,
  "toolTipFontColor": "#FFFFFF",
  "toolTipShadowOpacity": 0,
  "playbackBarProgressBorderSize": 0,
  "top": 0,
  "progressBarBorderRadius": 0,
  "propagateClick": false,
  "progressBarBorderColor": "#000000",
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "playbackBarBottom": 5,
  "id": "MainViewer",
  "playbackBarHeadBorderRadius": 0,
  "class": "ViewerArea",
  "progressOpacity": 1,
  "toolTipPaddingRight": 14,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "progressBarBackgroundColorDirection": "vertical",
  "borderSize": 0,
  "progressRight": 0,
  "borderRadius": 0,
  "progressBorderColor": "#000000",
  "playbackBarHeadShadowColor": "#000000",
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "playbackBarHeadBorderColor": "#000000",
  "toolTipTextShadowOpacity": 1,
  "toolTipPaddingBottom": 9,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "shadow": false,
  "playbackBarHeadShadow": true,
  "playbackBarHeadBorderSize": 0
 },
 {
  "paddingTop": 0,
  "minHeight": 50,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "22.545%",
  "gap": 1,
  "paddingRight": 0,
  "minWidth": 265,
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "top": "89%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "middle",
  "scrollBarOpacity": 0.5,
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "class": "Container",
  "bottom": "3%",
  "horizontalAlign": "right",
  "creationPolicy": "delayed",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 5,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "--Settings Button Set"
  },
  "layout": "horizontal",
  "backgroundOpacity": 0,
  "right": 25,
  "shadow": false,
  "children": [
   {
    "paddingTop": 0,
    "minHeight": 1,
    "scrollBarWidth": 10,
    "paddingLeft": 0,
    "width": "75.269%",
    "gap": 10,
    "paddingRight": 0,
    "height": "100%",
    "minWidth": 1,
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "class": "Container",
    "horizontalAlign": "right",
    "creationPolicy": "delayed",
    "borderSize": 0,
    "layout": "horizontal",
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "data": {
     "name": "-Hide buttons"
    },
    "backgroundOpacity": 0,
    "shadow": false,
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "paddingTop": 0,
      "minHeight": 1,
      "paddingLeft": 0,
      "mode": "toggle",
      "width": "17.48%",
      "toolTipBackgroundColor": "#000000",
      "toolTipTextShadowVerticalLength": 0,
      "toolTipTextShadowBlurRadius": 3,
      "paddingRight": 0,
      "height": "76.75%",
      "minWidth": 1,
      "toolTipBorderSize": 0,
      "toolTip": "Full Screen",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "maxWidth": 70,
      "maxHeight": 70,
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#333333",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#FFFFFF",
      "cursor": "hand",
      "propagateClick": false,
      "toolTipDisplayTime": 600,
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "borderSize": 0,
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "borderRadius": 0,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "shadow": false,
      "toolTipBorderRadius": 1
     },
     {
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "paddingTop": 0,
      "minHeight": 1,
      "paddingLeft": 0,
      "mode": "toggle",
      "width": "17.15%",
      "toolTipBackgroundColor": "#000000",
      "toolTipTextShadowVerticalLength": 0,
      "toolTipTextShadowBlurRadius": 3,
      "paddingRight": 0,
      "height": "76.75%",
      "minWidth": 1,
      "toolTipBorderSize": 0,
      "toolTip": "Audio On/Off",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "maxWidth": 70,
      "maxHeight": 70,
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#333333",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#FFFFFF",
      "cursor": "hand",
      "propagateClick": false,
      "toolTipDisplayTime": 600,
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "borderSize": 0,
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "borderRadius": 0,
      "data": {
       "name": "Icon audio"
      },
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "shadow": false,
      "toolTipBorderRadius": 1
     }
    ]
   }
  ]
 },
 {
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "21%",
  "minHeight": 120,
  "paddingRight": 0,
  "gap": 10,
  "height": "25%",
  "minWidth": 300,
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "top": "3.5%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "top",
  "scrollBarOpacity": 0.5,
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "class": "Container",
  "horizontalAlign": "left",
  "creationPolicy": "delayed",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "layout": "vertical",
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "--Stickers Container"
  },
  "left": "2.14%",
  "backgroundOpacity": 0,
  "shadow": false
 },
 {
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColor": [
   "#000000"
  ],
  "paddingLeft": 15,
  "itemLabelPosition": "bottom",
  "paddingRight": 15,
  "itemBorderRadius": 0,
  "itemLabelGap": 9,
  "itemLabelFontColor": "#FFFFFF",
  "itemLabelHorizontalAlign": "center",
  "selectedItemLabelFontWeight": "bold",
  "backgroundColorRatios": [
   0
  ],
  "rollOverItemLabelFontColor": "#FFFFFF",
  "maxWidth": 150,
  "itemOpacity": 1,
  "scrollBarColor": "#52B7EF",
  "itemThumbnailShadow": false,
  "rollOverItemLabelFontWeight": "bold",
  "scrollBarOpacity": 1,
  "itemThumbnailWidth": 80,
  "itemBackgroundOpacity": 0,
  "scrollBarMargin": 4,
  "itemLabelFontStyle": "normal",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "selectedItemBackgroundColor": [],
  "itemThumbnailScaleMode": "fit_outside",
  "itemThumbnailBorderRadius": 50,
  "rollOverItemLabelTextDecoration": "underline",
  "itemVerticalAlign": "middle",
  "itemLabelFontWeight": "normal",
  "itemPaddingLeft": 3,
  "selectedItemLabelFontStyle": "italic",
  "backgroundColorDirection": "vertical",
  "paddingTop": 20,
  "minHeight": 1,
  "scrollBarWidth": 7,
  "selectedItemBackgroundOpacity": 0,
  "gap": 10,
  "height": "82.127%",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "itemLabelTextDecoration": "none",
  "itemThumbnailOpacity": 1,
  "itemPaddingBottom": 3,
  "minWidth": 1,
  "selectedItemLabelTextDecoration": "underline",
  "itemPaddingRight": 3,
  "selectedItemLabelFontSize": 12,
  "itemBackgroundColorDirection": "vertical",
  "paddingBottom": 20,
  "verticalAlign": "top",
  "selectedItemBorderSize": 0,
  "top": "3.5%",
  "selectedItemLabelFontColor": "#FFFFFF",
  "itemBackgroundColorRatios": [],
  "propagateClick": false,
  "itemMode": "normal",
  "selectedItemBackgroundColorRatios": [],
  "visible": false,
  "itemThumbnailHeight": 80,
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "class": "ThumbnailList",
  "horizontalAlign": "left",
  "itemPaddingTop": 3,
  "borderSize": 0,
  "itemBackgroundColor": [],
  "borderRadius": 3,
  "data": {
   "name": "-ThumbnailList"
  },
  "itemLabelFontFamily": "Arial",
  "selectedItemThumbnailShadowOpacity": 0.73,
  "itemHorizontalAlign": "center",
  "scrollBarVisible": "rollOver",
  "itemLabelFontSize": 12,
  "selectedItemThumbnailShadow": true,
  "right": "2%",
  "shadow": false,
  "selectedItemBorderRadius": 0,
  "backgroundOpacity": 0.25,
  "layout": "vertical",
  "selectedItemThumbnailShadowVerticalLength": 0
 },
 {
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "37.394%",
  "minHeight": 1,
  "height": 92,
  "paddingRight": 0,
  "gap": 1,
  "minWidth": 1,
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "scrollBarOpacity": 0.5,
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "bottom",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "class": "Container",
  "bottom": "3%",
  "horizontalAlign": "left",
  "creationPolicy": "delayed",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "-Discover Container"
  },
  "left": "2%",
  "layout": "vertical",
  "backgroundOpacity": 0,
  "shadow": false,
  "children": [
   {
    "paddingTop": 0,
    "minHeight": 1,
    "scrollBarWidth": 10,
    "paddingLeft": 0,
    "width": "100%",
    "gap": 10,
    "paddingRight": 0,
    "height": "55.435%",
    "minWidth": 1,
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "class": "Container",
    "horizontalAlign": "left",
    "creationPolicy": "delayed",
    "borderSize": 0,
    "layout": "horizontal",
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "data": {
     "name": "Container Content"
    },
    "backgroundOpacity": 0,
    "shadow": false
   }
  ]
 },
 {
  "paddingTop": 0,
  "minHeight": 1,
  "paddingLeft": 0,
  "width": "5%",
  "paddingRight": 0,
  "height": "5%",
  "minWidth": 1,
  "paddingBottom": 0,
  "maxWidth": 485,
  "maxHeight": 265,
  "scaleMode": "fit_inside",
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "top": "0.98%",
  "propagateClick": false,
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "verticalAlign": "middle",
  "class": "Image",
  "horizontalAlign": "center",
  "borderSize": 0,
  "borderRadius": 0,
  "data": {
   "name": "Image21736"
  },
  "backgroundOpacity": 0,
  "right": "0.6%",
  "shadow": false
 }
], 
 "paddingTop": 0,
 "scrollBarWidth": 10,
 "paddingLeft": 0,
 "width": "100%",
 "minHeight": 20,
 "paddingRight": 0,
 "gap": 10,
 "height": "100%",
 "minWidth": 20,
 "scrollBarColor": "#000000",
 "contentOpaque": false,
 "scrollBarOpacity": 0.5,
 "paddingBottom": 0,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "id": "rootPlayer",
 "class": "Player",
 "vrPolyfillScale": 0.85,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "creationPolicy": "delayed",
 "borderSize": 0,
 "scrollBarMargin": 2,
 "layout": "absolute",
 "borderRadius": 0,
 "data": {
  "name": "Player463"
 },
 "scripts": {
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "existsKey": function(key){  return key in window; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "unregisterKey": function(key){  delete window[key]; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "registerKey": function(key, value){  window[key] = value; },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "getKey": function(key){  return window[key]; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; }
 },
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "scrollBarVisible": "rollOver",
 "backgroundPreloadEnabled": true,
 "shadow": false,
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "mouseWheelEnabled": true
})