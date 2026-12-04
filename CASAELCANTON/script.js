TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "rollOverOpacity": 0.8,
   "class": "Menu",
   "rollOverFontColor": "#FFFFFF",
   "fontColor": "#FFFFFF",
   "opacity": 0.4,
   "label": "Media",
   "backgroundColor": "#404040",
   "fontFamily": "Arial",
   "selectedBackgroundColor": "#202020",
   "rollOverBackgroundColor": "#000000",
   "selectedFontColor": "#FFFFFF",
   "id": "Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
   "children": [
    {
     "class": "MenuItem",
     "label": "01. 360 EXTERIOR",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "class": "MenuItem",
     "label": "02. 360 INTERIOR",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "03.  360 INTERIOR (patio)",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "04.  360 INTERIOR (jacuzzi)",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "05.  360 INTERIOR (terraza)",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    }
   ]
  },
  "id": "panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DB2C0E29_C843_6CD5_41DF_5E0CA3500A6F",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546, this.camera_DE0D52EE_C847_952F_41C7_86E3B5D7D2CE); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.49,
        "yaw": 4.12,
        "image": {
         "levels": [
          {
           "height": 374,
           "class": "ImageResourceLevel",
           "width": 151,
           "url": "media/panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.87
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_t.jpg",
  "class": "Panorama",
  "label": "01. 360 EXTERIOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaPlayer",
  "touchControlMode": "drag_acceleration",
  "id": "MainViewerPanoramaPlayer",
  "preloadEnabled": false,
  "displayPlaybackBar": true,
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingTop": 0,
   "paddingLeft": 0,
   "mode": "push",
   "width": "17.15%",
   "maxWidth": 70,
   "paddingRight": 0,
   "height": "76.75%",
   "paddingBottom": 0,
   "transparencyActive": false,
   "cursor": "hand",
   "propagateClick": false,
   "verticalAlign": "middle",
   "minHeight": 1,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "horizontalAlign": "center",
   "maxHeight": 70,
   "class": "IconButton",
   "borderSize": 0,
   "borderRadius": 0,
   "data": {
    "name": "IconButton8475"
   },
   "backgroundOpacity": 0,
   "shadow": false,
   "minWidth": 1
  },
  "gyroscopeEnabled": true,
  "viewerArea": "this.MainViewer",
  "gyroscopeVerticalDraggingEnabled": false,
  "mouseControlMode": "drag_rotation"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.23,
   "pitch": -0.24
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
  "id": "panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_D597C0CF_C7C3_756D_41C1_4A06C855ED56",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317, this.camera_DE75B301_C847_94D5_41E0_400E6585DDF3); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 13.96,
        "yaw": 172.21,
        "image": {
         "levels": [
          {
           "height": 541,
           "class": "ImageResourceLevel",
           "width": 251,
           "url": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -7.06
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_D57A2FCB_C7C7_AB55_41DC_0CDA3A6BA237",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0, this.camera_DE7D2313_C847_94F5_41E8_36CDAAA0D154); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.01,
        "yaw": 5.88,
        "image": {
         "levels": [
          {
           "height": 621,
           "class": "ImageResourceLevel",
           "width": 214,
           "url": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.75
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_t.jpg",
  "class": "Panorama",
  "label": "02. 360 INTERIOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 29.39,
   "pitch": -7.47
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
  "id": "panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DB350573_C842_FF35_41E2_3B6877596BCA",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546, this.camera_DE5DC349_C847_9B55_41A2_637C2288C8BB); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.49,
        "yaw": 93.56,
        "image": {
         "levels": [
          {
           "height": 513,
           "class": "ImageResourceLevel",
           "width": 223,
           "url": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.51
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DCCB671F_C842_9CED_41CC_933867637915",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806, this.camera_DE517337_C847_9B3D_41D6_3616309EC7AA); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 9.83,
        "yaw": 11.32,
        "image": {
         "levels": [
          {
           "height": 229,
           "class": "ImageResourceLevel",
           "width": 175,
           "url": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.33
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_t.jpg",
  "class": "Panorama",
  "label": "03.  360 INTERIOR (patio)",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
  "id": "panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DD3699A7_C85D_F7DD_41D3_5D06B3B450B6",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806, this.camera_DE6A6325_C847_94DD_41C4_4535E74FF9C9); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 11.71,
        "yaw": 89.96,
        "image": {
         "levels": [
          {
           "height": 234,
           "class": "ImageResourceLevel",
           "width": 211,
           "url": "media/panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 8.59
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 130,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_t.jpg",
  "class": "Panorama",
  "label": "04.  360 INTERIOR (jacuzzi)",
  "partial": false,
  "vfov": 180,
  "hfovMin": 60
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
  "class": "PanoramaCamera",
  "id": "panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
  "id": "panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DC125160_C85E_B753_41C8_6FCAD1F01089",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0, this.camera_DEBB1373_C847_9B35_41C4_1CF3D48913C1); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.58,
        "yaw": 4.16,
        "image": {
         "levels": [
          {
           "height": 252,
           "class": "ImageResourceLevel",
           "width": 153,
           "url": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.21
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_DD2681B1_C85E_9735_41B6_6DF13AF97504",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0, this.camera_DE4F4359_C847_9B75_41D6_490C681161DE); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Imagen"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 12.34,
        "yaw": 104.53,
        "image": {
         "levels": [
          {
           "height": 279,
           "class": "ImageResourceLevel",
           "width": 220,
           "url": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.46
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_t.jpg",
  "class": "Panorama",
  "label": "05.  360 INTERIOR (terraza)",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317",
    "camera": "this.panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546",
    "camera": "this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0",
    "camera": "this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0",
    "camera": "this.panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806",
    "camera": "this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317",
    "camera": "this.panorama_C90C076E_C7CD_9B2F_41E3_0D4FCEE1C317_camera",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546",
    "camera": "this.panorama_C9B188B3_C7CD_F535_41C9_F3EEF374E546_camera",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0",
    "camera": "this.panorama_C94F3993_C7CD_77F5_41B9_A0C7F5E46DB0_camera",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0",
    "camera": "this.panorama_DBCA5DB2_C842_AF37_41BA_3EA6309CD8E0_camera",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806",
    "camera": "this.panorama_DBBF132D_C842_9B2D_41D6_DD08EE3E0806_camera",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 0)"
   }
  ]
 },
 "this.Menu_DE0472D8_C847_9573_41E4_B57C0B6036B3",
 {
  "class": "PanoramaCamera",
  "id": "camera_DE0D52EE_C847_952F_41C7_86E3B5D7D2CE",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -7.79,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DE75B301_C847_94D5_41E0_400E6585DDF3",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -175.88,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DE7D2313_C847_94F5_41E8_36CDAAA0D154",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -86.44,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DE6A6325_C847_94DD_41C4_4535E74FF9C9",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -75.47,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DE517337_C847_9B3D_41D6_3616309EC7AA",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -175.84,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DE5DC349_C847_9B55_41A2_637C2288C8BB",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -174.12,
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
  "class": "PanoramaCamera",
  "id": "camera_DE4F4359_C847_9B75_41D6_490C681161DE",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -90.04,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_DEBB1373_C847_9B35_41C4_1CF3D48913C1",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -168.68,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "thumbnailUrl": "media/photo_3CEF1678_3029_2E72_41A4_8E51D9193BD6_t.jpg",
  "class": "Photo",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3CEF1678_3029_2E72_41A4_8E51D9193BD6",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3CEF1678_3029_2E72_41A4_8E51D9193BD6.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3CCC8D20_3029_2393_41C2_A8391BD0AF97_t.jpg",
  "class": "Photo",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3CCC8D20_3029_2393_41C2_A8391BD0AF97",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3CCC8D20_3029_2393_41C2_A8391BD0AF97.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3C68330A_3029_6796_4189_379A96D8811E_t.jpg",
  "class": "Photo",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3C68330A_3029_6796_4189_379A96D8811E",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3C68330A_3029_6796_4189_379A96D8811E.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3C6B890D_3029_63AD_41C6_729DBC1A71F1_t.jpg",
  "class": "Photo",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3C6B890D_3029_63AD_41C6_729DBC1A71F1",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3C6B890D_3029_63AD_41C6_729DBC1A71F1.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3C11CE8B_3029_7E95_41B1_4FFC2D6AA3C3_t.jpg",
  "class": "Photo",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3C11CE8B_3029_7E95_41B1_4FFC2D6AA3C3",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3C11CE8B_3029_7E95_41B1_4FFC2D6AA3C3.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3C15A3F8_3029_6672_41B3_1561DE53E77F_t.jpg",
  "class": "Photo",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3C15A3F8_3029_6672_41B3_1561DE53E77F",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3C15A3F8_3029_6672_41B3_1561DE53E77F.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_3C10B992_3029_62B6_41A7_459BC8FDFCA9_t.jpg",
  "class": "Photo",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_3C10B992_3029_62B6_41A7_459BC8FDFCA9",
  "height": 2000,
  "duration": 5000,
  "image": {
   "levels": [
    {
     "url": "media/photo_3C10B992_3029_62B6_41A7_459BC8FDFCA9.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "class": "MediaAudio",
  "autoplay": true,
  "id": "audio_DBBDA678_C84E_BD33_41C9_E4704BD78F03",
  "audio": {
   "oggUrl": "media/audio_DBBDA678_C84E_BD33_41C9_E4704BD78F03.ogg",
   "class": "AudioResource",
   "mp3Url": "media/audio_DBBDA678_C84E_BD33_41C9_E4704BD78F03.mp3"
  },
  "data": {
   "label": "Bird Sound Effect"
  }
 }
], "children": [
 {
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
  "toolTipShadowColor": "#333333",
  "progressLeft": 0,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "minHeight": 50,
  "toolTipOpacity": 0.7,
  "toolTipBorderColor": "#767676",
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "playbackBarBackgroundColorDirection": "vertical",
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
  "playbackBarHeadShadowHorizontalLength": 0,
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
  "minWidth": 100,
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarHeadShadowBlurRadius": 3,
  "width": "100%",
  "height": "100%",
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
  "playbackBarHeadBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "propagateClick": false,
  "top": 0,
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarBottom": 5,
  "id": "MainViewer",
  "progressBarBorderColor": "#000000",
  "progressOpacity": 1,
  "toolTipPaddingRight": 14,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "progressBarBackgroundColorDirection": "vertical",
  "progressBorderColor": "#000000",
  "class": "ViewerArea",
  "borderSize": 0,
  "progressRight": 0,
  "borderRadius": 0,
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
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "layout": "horizontal",
  "bottom": "3%",
  "horizontalAlign": "right",
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 5,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "--Settings Button Set"
  },
  "backgroundOpacity": 0,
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
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "layout": "horizontal",
    "horizontalAlign": "right",
    "class": "Container",
    "borderSize": 0,
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "data": {
     "name": "-Hide buttons"
    },
    "backgroundOpacity": 0,
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "paddingTop": 0,
      "toolTipBackgroundColor": "#000000",
      "paddingLeft": 0,
      "mode": "toggle",
      "width": "17.48%",
      "toolTipTextShadowVerticalLength": 0,
      "maxWidth": 70,
      "paddingRight": 0,
      "height": "76.75%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipBorderSize": 0,
      "toolTip": "Full Screen",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "toolTipDisplayTime": 600,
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
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "maxHeight": 70,
      "class": "IconButton",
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
      "toolTipBorderRadius": 1,
      "shadow": false,
      "minWidth": 1
     },
     {
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "paddingTop": 0,
      "toolTipBackgroundColor": "#000000",
      "paddingLeft": 0,
      "mode": "toggle",
      "width": "17.15%",
      "toolTipTextShadowVerticalLength": 0,
      "maxWidth": 70,
      "paddingRight": 0,
      "height": "76.75%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipBorderSize": 0,
      "toolTip": "Audio On/Off",
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontSize": 13,
      "toolTipDisplayTime": 600,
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
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "horizontalAlign": "center",
      "maxHeight": 70,
      "class": "IconButton",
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
      "toolTipBorderRadius": 1,
      "shadow": false,
      "minWidth": 1
     }
    ],
    "creationPolicy": "delayed",
    "shadow": false,
    "minWidth": 1
   }
  ],
  "creationPolicy": "delayed",
  "shadow": false,
  "minWidth": 265
 },
 {
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "paddingLeft": 0,
  "width": "21%",
  "gap": 10,
  "paddingRight": 0,
  "height": "25%",
  "scrollBarColor": "#000000",
  "paddingBottom": 0,
  "contentOpaque": false,
  "top": "3.5%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "top",
  "minHeight": 120,
  "scrollBarOpacity": 0.5,
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "layout": "vertical",
  "horizontalAlign": "left",
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "--Stickers Container"
  },
  "left": "2.14%",
  "backgroundOpacity": 0,
  "creationPolicy": "delayed",
  "shadow": false,
  "minWidth": 300
 },
 {
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColor": [
   "#000000"
  ],
  "paddingLeft": 15,
  "itemLabelPosition": "bottom",
  "maxWidth": 150,
  "paddingRight": 15,
  "itemBorderRadius": 0,
  "itemLabelFontColor": "#FFFFFF",
  "itemLabelGap": 9,
  "selectedItemLabelFontWeight": "bold",
  "backgroundColorRatios": [
   0
  ],
  "rollOverItemLabelFontWeight": "bold",
  "itemLabelHorizontalAlign": "center",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarColor": "#52B7EF",
  "itemThumbnailShadow": false,
  "itemOpacity": 1,
  "scrollBarOpacity": 1,
  "itemBackgroundOpacity": 0,
  "itemThumbnailWidth": 80,
  "minHeight": 1,
  "selectedItemThumbnailShadowVerticalLength": 0,
  "scrollBarMargin": 4,
  "itemThumbnailScaleMode": "fit_outside",
  "itemLabelFontStyle": "normal",
  "itemThumbnailBorderRadius": 50,
  "rollOverItemLabelTextDecoration": "underline",
  "itemVerticalAlign": "middle",
  "selectedItemBackgroundColor": [],
  "itemLabelFontWeight": "normal",
  "backgroundColorDirection": "vertical",
  "selectedItemLabelFontStyle": "italic",
  "minWidth": 1,
  "itemPaddingLeft": 3,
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
  "top": "3.5%",
  "itemBackgroundColorRatios": [],
  "propagateClick": false,
  "layout": "vertical",
  "itemMode": "normal",
  "selectedItemBackgroundColorRatios": [],
  "visible": false,
  "itemThumbnailHeight": 80,
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "horizontalAlign": "left",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "data": {
   "name": "-ThumbnailList"
  },
  "itemLabelFontSize": 12,
  "borderSize": 0,
  "itemBackgroundColor": [],
  "borderRadius": 3,
  "scrollBarVisible": "rollOver",
  "itemPaddingTop": 3,
  "selectedItemThumbnailShadowOpacity": 0.73,
  "itemHorizontalAlign": "center",
  "backgroundOpacity": 0.25,
  "class": "ThumbnailList",
  "selectedItemThumbnailShadow": true,
  "right": "2%",
  "selectedItemBorderRadius": 0,
  "shadow": false,
  "itemLabelFontFamily": "Arial"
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
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "layout": "vertical",
  "bottom": "3%",
  "horizontalAlign": "left",
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "data": {
   "name": "-Discover Container"
  },
  "left": "2%",
  "backgroundOpacity": 0,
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
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "layout": "horizontal",
    "horizontalAlign": "left",
    "class": "Container",
    "borderSize": 0,
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "data": {
     "name": "Container Content"
    },
    "backgroundOpacity": 0,
    "creationPolicy": "delayed",
    "shadow": false,
    "minWidth": 1
   }
  ],
  "creationPolicy": "delayed",
  "shadow": false,
  "minWidth": 1
 }
], 
 "paddingTop": 0,
 "creationPolicy": "delayed",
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
 "id": "rootPlayer",
 "verticalAlign": "top",
 "vrPolyfillScale": 0.85,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "class": "Player",
 "borderSize": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "data": {
  "name": "Player463"
 },
 "scripts": {
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "existsKey": function(key){  return key in window; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "unregisterKey": function(key){  delete window[key]; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getKey": function(key){  return window[key]; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "registerKey": function(key, value){  window[key] = value; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); }
 },
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "layout": "absolute",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }; this.playAudioList([this.audio_DBBDA678_C84E_BD33_41C9_E4704BD78F03])",
 "scrollBarVisible": "rollOver",
 "backgroundPreloadEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "shadow": false,
 "minWidth": 20
})