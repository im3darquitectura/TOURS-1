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
   "id": "Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
   "class": "Menu",
   "children": [
    {
     "class": "MenuItem",
     "label": "ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "class": "MenuItem",
     "label": "COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "SALÓN COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "4. 360 - ALCOBA PPAL  79",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "5. 360 - ALCOBA 2  79",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "class": "MenuItem",
     "label": "6. 360 - ESTUDIO 79",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    }
   ]
  },
  "id": "panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EE333CF_2F03_76F4_41C0_55F471ACE00F",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF, this.camera_22E2336B_2FB5_EA0F_41BA_51CC88397C34); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 6.76,
        "yaw": -85.92,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 138,
           "width": 121,
           "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_0_HS_5_0.png"
          }
         ]
        },
        "pitch": -4.82
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EE563B6_2F03_3694_41C0_691A380EB178",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 5.09,
        "yaw": -140.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 94,
           "width": 90,
           "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_0_HS_6_0.png"
          }
         ]
        },
        "pitch": -0.82
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3DBB4BAD_2F03_16B4_41C1_A34AEFB46C98",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 5.34,
        "yaw": -162.87,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 107,
           "width": 95,
           "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -1.2
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3CB85238_2F01_319C_41C0_70134319A37C",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE, this.camera_22FC838B_2FB5_EA08_41BD_E5D8C6A33CC4); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 4.8,
        "yaw": 138,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 116,
           "width": 88,
           "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_0_HS_8_0.png"
          }
         ]
        },
        "pitch": -13.77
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
       "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_t.jpg",
  "class": "Panorama",
  "label": "ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingTop": 0,
   "maxWidth": 70,
   "mode": "push",
   "width": "17.15%",
   "paddingLeft": 0,
   "paddingRight": 0,
   "height": "76.75%",
   "paddingBottom": 0,
   "transparencyActive": false,
   "cursor": "hand",
   "propagateClick": false,
   "verticalAlign": "middle",
   "minHeight": 1,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "class": "IconButton",
   "horizontalAlign": "center",
   "maxHeight": 70,
   "borderSize": 0,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "data": {
    "name": "IconButton8475"
   },
   "shadow": false,
   "minWidth": 1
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
  "id": "panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 165.39,
   "pitch": -3.58
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
  "id": "panorama_28863B05_248C_2B6A_41BC_34B6E41012AF",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3D3BF5A6_2F03_12B5_41C2_6C9C22718644",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A, this.camera_22C9D3B0_2FB5_EA18_41C1_1F1625274EF6); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 5.6,
        "yaw": -35.63,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 121,
           "width": 100,
           "url": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -4.58
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EED258C_2F03_1375_418E_F1D45ADB580A",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE, this.camera_22DF13C1_2FB5_EA78_41C5_9EBB6F6437BA); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 4.73,
        "yaw": -2.4,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 94,
           "width": 84,
           "url": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_0_HS_4_0.png"
          }
         ]
        },
        "pitch": -5.89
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
       "url": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_t.jpg",
  "class": "Panorama",
  "label": "COCINA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -177.72,
   "pitch": -1.08
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
  "id": "panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EE118E0_2F01_12AD_41C5_0E34708DBE54",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A, this.camera_220D7419_2FB5_EE08_41B3_C2327C27FCB3); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.59,
        "yaw": -146.05,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_0_HS_4_0.png"
          }
         ]
        },
        "pitch": -3.2
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EE931A4_2F01_12B5_41B9_D6E30D06157F",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF, this.camera_222123F6_2FB5_EA18_41B6_850ED473B86B); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 8.41,
        "yaw": -179.55,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 167,
           "width": 150,
           "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_0_HS_5_0.png"
          }
         ]
        },
        "pitch": -3.6
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3D8B4D62_2F02_F3AD_41C2_42931C6F9CF7",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8, this.camera_2205F42B_2FB5_EE08_418A_D67FB8D96202); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.58,
        "yaw": 127.53,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_0_HS_6_0.png"
          }
         ]
        },
        "pitch": -4.21
       }
      ]
     },
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EC133A7_2F03_36B3_41B7_C2EC6C100E5C",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D, this.camera_22377408_2FB5_EE08_41C4_DC9768B4A8B7); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.58,
        "yaw": 104.92,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_0_HS_7_0.png"
          }
         ]
        },
        "pitch": -4.71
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
       "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_t.jpg",
  "class": "Panorama",
  "label": "SAL\u00d3N COMEDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -92.85,
   "pitch": -0.09
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
  "id": "panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EF27B48_2F01_17FD_41C6_1AB8F872EC77",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE, this.camera_22E8B368_2FB5_EA08_41BC_5B48F5EAAA6A); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.55,
        "yaw": -143.29,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_0_HS_1_0.png"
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
       "url": "media/panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_t.jpg",
  "class": "Panorama",
  "label": "4. 360 - ALCOBA PPAL  79",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 51.48,
   "pitch": -7.8
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
  "id": "panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3FE85BA9_2F01_16BF_41B6_C418EDFDE6CC",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE, this.camera_22D503D3_2FB5_EA18_41C5_044388A89733); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "OPCI\u00d3N ESTUDIO"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.53,
        "yaw": -45.82,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -7.73
       }
      ]
     },
     {
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 23.55,
        "yaw": 91.19,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 16,
           "width": 74,
           "url": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_0_HS_3_0_map.gif"
          }
         ]
        },
        "pitch": -14.88
       }
      ],
      "enabledInCardboard": true,
      "id": "overlay_3EA58EC2_2F01_0EED_41A7_0B9DF749C9D8",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.setCameraSameSpotAsMedia(this.camera_222B53E4_2FB5_EA38_41AB_CE9CDFA5D595, this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8); this.startPanoramaWithCamera(this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3, this.camera_222B53E4_2FB5_EA38_41AB_CE9CDFA5D595); this.mainPlayList.set('selectedIndex', 5)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "OPCI\u00d3N ESTUDIO"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 23.55,
        "yaw": 91.19,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 94,
           "width": 435,
           "url": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -14.88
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
       "url": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_t.jpg",
  "class": "Panorama",
  "label": "5. 360 - ALCOBA 2  79",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.02,
   "pitch": -8.06
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
  "id": "panorama_2392EE1B_2F01_1193_41AA_EFED413537F3",
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_t.jpg",
    "overlays": [
     {
      "maps": [],
      "enabledInCardboard": true,
      "id": "overlay_3EB2C307_2F01_7773_41AC_4FCE2620EF5F",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image",
        "click": "this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 7.53,
        "yaw": -46.32,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 134,
           "width": 135,
           "url": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_0_HS_3_0.png"
          }
         ]
        },
        "pitch": -7.73
       }
      ]
     },
     {
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "hfov": 23.55,
        "yaw": 91.19,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 16,
           "width": 74,
           "url": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_0_HS_6_0_map.gif"
          }
         ]
        },
        "pitch": -14.88
       }
      ],
      "enabledInCardboard": true,
      "id": "overlay_3E8EA5B0_2F1F_12AD_41B6_966C31D667A9",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.setCameraSameSpotAsMedia(this.camera_22F3839D_2FB5_EA0B_41C2_B56E8AF91382, this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3); this.startPanoramaWithCamera(this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8, this.camera_22F3839D_2FB5_EA0B_41C2_B56E8AF91382); this.mainPlayList.set('selectedIndex', 4)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "class": "HotspotPanoramaOverlay",
      "data": {
       "label": "OPCI\u00d3N ALCOBA"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "hfov": 23.55,
        "yaw": 91.19,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "class": "ImageResourceLevel",
           "height": 94,
           "width": 435,
           "url": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_0_HS_6_0.png"
          }
         ]
        },
        "pitch": -14.88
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
       "url": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_hq.jpeg"
      },
      {
       "class": "ImageResourceLevel",
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3.jpeg"
      }
     ]
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_t.jpg",
  "class": "Panorama",
  "label": "6. 360 - ESTUDIO 79",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.23,
   "pitch": -8.12
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A",
    "camera": "this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF",
    "camera": "this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE",
    "camera": "this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D",
    "camera": "this.panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8",
    "camera": "this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3",
    "camera": "this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 0)",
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
    "media": "this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A",
    "camera": "this.panorama_2F775A6F_24B4_55B6_41C1_A97F2956800A_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF",
    "camera": "this.panorama_28863B05_248C_2B6A_41BC_34B6E41012AF_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE",
    "camera": "this.panorama_2F71ABD3_248C_2AEE_419B_1D1B4E0EA8CE_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D",
    "camera": "this.panorama_200CC1D3_2B18_844A_41AF_F21D60532D0D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8",
    "camera": "this.panorama_217286FE_2B1B_8C3A_41BA_01BE68AC45C8_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 0)",
    "media": "this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3",
    "camera": "this.panorama_2392EE1B_2F01_1193_41AA_EFED413537F3_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 "this.Menu_22EF8352_2FB5_EA18_41C1_A5CE53779F75",
 {
  "id": "camera_22E8B368_2FB5_EA08_41BC_5B48F5EAAA6A",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -75.08,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22E2336B_2FB5_EA0F_41BA_51CC88397C34",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 144.37,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22FC838B_2FB5_EA08_41BD_E5D8C6A33CC4",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 33.95,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22F3839D_2FB5_EA0B_41C2_B56E8AF91382",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.02,
   "pitch": -8.06
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22C9D3B0_2FB5_EA18_41C1_1F1625274EF6",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 94.08,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22DF13C1_2FB5_EA78_41C5_9EBB6F6437BA",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.45,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22D503D3_2FB5_EA18_41C5_044388A89733",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -52.47,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_222B53E4_2FB5_EA38_41AB_CE9CDFA5D595",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.23,
   "pitch": -8.12
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_222123F6_2FB5_EA18_41B6_850ED473B86B",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 177.6,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_22377408_2FB5_EE08_41C4_DC9768B4A8B7",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 36.71,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_220D7419_2FB5_EE08_41B3_C2327C27FCB3",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -42,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "id": "camera_2205F42B_2FB5_EE08_418A_D67FB8D96202",
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 134.18,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "thumbnailUrl": "media/photo_2F9D4671_248C_3DAA_418B_1769EE585589_t.jpg",
  "height": 4000,
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_2F9D4671_248C_3DAA_418B_1769EE585589",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_2F9D4671_248C_3DAA_418B_1769EE585589.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_29908E5A_248C_6D9E_41B4_26282D0536A1_t.jpg",
  "height": 4000,
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_29908E5A_248C_6D9E_41B4_26282D0536A1",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_29908E5A_248C_6D9E_41B4_26282D0536A1.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_29971862_248C_D5AE_41B0_1E8E28800909_t.jpg",
  "height": 4000,
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_29971862_248C_D5AE_41B0_1E8E28800909",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_29971862_248C_D5AE_41B0_1E8E28800909.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_2879EE52_248C_2DEE_41B8_647741E85453_t.jpg",
  "height": 4000,
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_2879EE52_248C_2DEE_41B8_647741E85453",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_2879EE52_248C_2DEE_41B8_647741E85453.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_282356B2_248C_7AA9_41C0_79077363248B_t.jpg",
  "height": 4000,
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_282356B2_248C_7AA9_41C0_79077363248B",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_282356B2_248C_7AA9_41C0_79077363248B.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_2861D0AC_248F_D6BA_41A2_92D8ED9071CB_t.jpg",
  "height": 4000,
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_2861D0AC_248F_D6BA_41A2_92D8ED9071CB",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_2861D0AC_248F_D6BA_41A2_92D8ED9071CB.jpg"
    }
   ]
  }
 },
 {
  "thumbnailUrl": "media/photo_28DFCB81_248C_2B6A_41B5_B62E6DD7D418_t.jpg",
  "height": 4000,
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 8000,
  "id": "photo_28DFCB81_248C_2B6A_41B5_B62E6DD7D418",
  "class": "Photo",
  "duration": 5000,
  "image": {
   "class": "ImageResource",
   "levels": [
    {
     "class": "ImageResourceLevel",
     "url": "media/photo_28DFCB81_248C_2B6A_41B5_B62E6DD7D418.jpg"
    }
   ]
  }
 }
], "children": [
 {
  "toolTipShadowHorizontalLength": 0,
  "shadow": false,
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
  "toolTipShadowVerticalLength": 0,
  "toolTipShadowColor": "#000000",
  "progressLeft": 0,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "minHeight": 50,
  "toolTipOpacity": 1,
  "toolTipBorderColor": "#767676",
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "playbackBarBackgroundColorDirection": "vertical",
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarBorderSize": 0,
  "playbackBarProgressOpacity": 1,
  "transitionDuration": 500,
  "playbackBarRight": 0,
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarLeft": 0,
  "progressBarBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "toolTipBorderRadius": 3,
  "paddingTop": 0,
  "minWidth": 100,
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarHeadShadowBlurRadius": 3,
  "playbackBarHeadShadowHorizontalLength": 0,
  "width": "100%",
  "height": "100%",
  "toolTipBorderSize": 6,
  "progressBackgroundColorDirection": "vertical",
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "playbackBarHeadHeight": 15,
  "toolTipDisplayTime": 600,
  "paddingBottom": 0,
  "toolTipFontColor": "#000000",
  "toolTipShadowOpacity": 0.38,
  "playbackBarProgressBorderSize": 0,
  "playbackBarHeadBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "propagateClick": false,
  "playbackBarHeadShadowVerticalLength": 0,
  "top": 0,
  "transitionMode": "blending",
  "toolTipFontFamily": "PT Mono",
  "playbackBarBottom": 5,
  "id": "MainViewer",
  "progressBarBorderColor": "#000000",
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
  "playbackBarHeadShadow": true,
  "playbackBarHeadBorderSize": 0
 },
 {
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "22.545%",
  "gap": 1,
  "paddingRight": 0,
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "top": "89%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "middle",
  "minHeight": 50,
  "scrollBarOpacity": 0.5,
  "creationPolicy": "delayed",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "layout": "horizontal",
  "class": "Container",
  "bottom": "3%",
  "horizontalAlign": "right",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 5,
  "scrollBarVisible": "rollOver",
  "backgroundOpacity": 0,
  "data": {
   "name": "--Settings Button Set"
  },
  "right": 25,
  "children": [
   {
    "paddingTop": 0,
    "scrollBarWidth": 10,
    "paddingLeft": 0,
    "width": "75.269%",
    "gap": 10,
    "paddingRight": 0,
    "height": "100%",
    "scrollBarColor": "#000000",
    "paddingBottom": 0,
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "minHeight": 1,
    "creationPolicy": "delayed",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "layout": "horizontal",
    "class": "Container",
    "horizontalAlign": "right",
    "borderSize": 0,
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "backgroundOpacity": 0,
    "data": {
     "name": "-Hide buttons"
    },
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "paddingTop": 0,
      "toolTipBackgroundColor": "#000000",
      "maxWidth": 70,
      "mode": "toggle",
      "width": "17.48%",
      "toolTipTextShadowVerticalLength": 0,
      "paddingLeft": 0,
      "paddingRight": 0,
      "height": "76.75%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipBorderSize": 6,
      "toolTip": "Full Screen",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "toolTipDisplayTime": 600,
      "toolTipShadowVerticalLength": 0,
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#000000",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0.38,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#000000",
      "cursor": "hand",
      "propagateClick": false,
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipFontFamily": "PT Mono",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "class": "IconButton",
      "toolTipOpacity": 1,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "maxHeight": 70,
      "borderSize": 0,
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "borderRadius": 0,
      "toolTipShadowHorizontalLength": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipShadowSpread": 0,
      "toolTipBorderRadius": 3,
      "shadow": false,
      "minWidth": 1
     },
     {
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "paddingTop": 0,
      "toolTipBackgroundColor": "#000000",
      "maxWidth": 70,
      "mode": "toggle",
      "width": "17.15%",
      "toolTipTextShadowVerticalLength": 0,
      "paddingLeft": 0,
      "paddingRight": 0,
      "height": "76.75%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipBorderSize": 6,
      "toolTip": "Audio On/Off",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "toolTipDisplayTime": 600,
      "toolTipShadowVerticalLength": 0,
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#000000",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0.38,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#000000",
      "cursor": "hand",
      "propagateClick": false,
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipFontFamily": "PT Mono",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "class": "IconButton",
      "toolTipOpacity": 1,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "maxHeight": 70,
      "borderSize": 0,
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "borderRadius": 0,
      "toolTipShadowHorizontalLength": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "data": {
       "name": "Icon audio"
      },
      "toolTipShadowSpread": 0,
      "toolTipBorderRadius": 3,
      "shadow": false,
      "minWidth": 1
     }
    ],
    "shadow": false,
    "minWidth": 1
   }
  ],
  "shadow": false,
  "minWidth": 265
 },
 {
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColor": [
   "#000000"
  ],
  "maxWidth": 150,
  "itemLabelPosition": "bottom",
  "paddingLeft": 15,
  "paddingRight": 15,
  "itemBorderRadius": 0,
  "itemLabelFontColor": "#FFFFFF",
  "itemLabelGap": 9,
  "selectedItemLabelFontWeight": "bold",
  "backgroundColorRatios": [
   0
  ],
  "itemLabelHorizontalAlign": "center",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "itemOpacity": 1,
  "scrollBarColor": "#52B7EF",
  "itemThumbnailShadow": false,
  "rollOverItemLabelFontWeight": "bold",
  "scrollBarOpacity": 1,
  "itemThumbnailWidth": 80,
  "minHeight": 1,
  "itemBackgroundOpacity": 0,
  "scrollBarMargin": 4,
  "itemLabelFontStyle": "normal",
  "selectedItemBackgroundColor": [],
  "itemThumbnailScaleMode": "fit_outside",
  "itemThumbnailBorderRadius": 50,
  "rollOverItemLabelTextDecoration": "underline",
  "itemVerticalAlign": "middle",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "itemLabelFontWeight": "normal",
  "itemPaddingLeft": 3,
  "selectedItemLabelFontStyle": "italic",
  "backgroundColorDirection": "vertical",
  "minWidth": 1,
  "paddingTop": 20,
  "itemThumbnailOpacity": 1,
  "scrollBarWidth": 7,
  "selectedItemBackgroundOpacity": 0,
  "gap": 10,
  "height": "82.127%",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "itemLabelTextDecoration": "none",
  "selectedItemBorderSize": 0,
  "itemPaddingBottom": 3,
  "selectedItemLabelTextDecoration": "underline",
  "itemPaddingRight": 3,
  "itemBackgroundColorDirection": "vertical",
  "selectedItemLabelFontSize": 12,
  "paddingBottom": 20,
  "selectedItemLabelFontColor": "#FFFFFF",
  "verticalAlign": "top",
  "selectedItemThumbnailShadowVerticalLength": 0,
  "top": "3.5%",
  "itemBackgroundColorRatios": [],
  "propagateClick": false,
  "layout": "vertical",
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
  "selectedItemBorderRadius": 0,
  "backgroundOpacity": 0.25,
  "shadow": false
 },
 {
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "37.394%",
  "gap": 1,
  "height": 92,
  "paddingRight": 0,
  "scrollBarColor": "#000000",
  "paddingBottom": 0,
  "contentOpaque": false,
  "scrollBarOpacity": 0.5,
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "bottom",
  "minHeight": 1,
  "creationPolicy": "delayed",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "layout": "vertical",
  "class": "Container",
  "bottom": "3%",
  "horizontalAlign": "left",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "left": "2%",
  "backgroundOpacity": 0,
  "data": {
   "name": "-Discover Container"
  },
  "children": [
   {
    "paddingTop": 0,
    "scrollBarWidth": 10,
    "paddingLeft": 0,
    "width": "100%",
    "gap": 10,
    "paddingRight": 0,
    "height": "55.435%",
    "scrollBarColor": "#000000",
    "paddingBottom": 0,
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "minHeight": 1,
    "creationPolicy": "delayed",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "layout": "horizontal",
    "class": "Container",
    "horizontalAlign": "left",
    "borderSize": 0,
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "backgroundOpacity": 0,
    "data": {
     "name": "Container Content"
    },
    "shadow": false,
    "minWidth": 1
   }
  ],
  "shadow": false,
  "minWidth": 1
 },
 {
  "paddingTop": 0,
  "maxWidth": 500,
  "width": "13.148%",
  "paddingLeft": 0,
  "paddingRight": 0,
  "height": "13.37%",
  "url": "skin/Image_233BDF32_2FBD_FA18_41C6_CCB71C1BEABA.png",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "top": "0%",
  "propagateClick": false,
  "verticalAlign": "middle",
  "minHeight": 1,
  "id": "Image_233BDF32_2FBD_FA18_41C6_CCB71C1BEABA",
  "class": "Image",
  "horizontalAlign": "center",
  "maxHeight": 300,
  "borderSize": 0,
  "borderRadius": 0,
  "left": "0%",
  "backgroundOpacity": 0,
  "data": {
   "name": "Image2045"
  },
  "shadow": false,
  "minWidth": 1
 }
], 
 "paddingTop": 0,
 "scrollBarWidth": 10,
 "paddingLeft": 0,
 "width": "100%",
 "gap": 10,
 "paddingRight": 0,
 "height": "100%",
 "mouseWheelEnabled": true,
 "scrollBarColor": "#000000",
 "contentOpaque": false,
 "scrollBarOpacity": 0.5,
 "paddingBottom": 0,
 "overflow": "visible",
 "propagateClick": false,
 "minHeight": 20,
 "creationPolicy": "delayed",
 "id": "rootPlayer",
 "verticalAlign": "top",
 "class": "Player",
 "vrPolyfillScale": 0.8,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "borderSize": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scripts": {
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "unregisterKey": function(key){  delete window[key]; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "registerKey": function(key, value){  window[key] = value; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "existsKey": function(key){  return key in window; },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "getKey": function(key){  return window[key]; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; }
 },
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "layout": "absolute",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "scrollBarVisible": "rollOver",
 "data": {
  "name": "Player463"
 },
 "backgroundPreloadEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "shadow": false,
 "minWidth": 20
})