var o = exports;
Object.defineProperty(o, "__esModule", {
  value: true
});
o.DRes = undefined;
(function (t) {
  var e;
  var i = {};
  var o = {};
  var n = {};
  var a = {};
  t.load_json = function (t, e) {
    cc.resources.loadDir("jsons", cc.JsonAsset, function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, o) {
      if (t) {
        cc.log("err = ", t);
      }
      for (var n = 0; n < o.length; n++) {
        var a = o[n];
        i[a.name] = a.json;
      }
      if (e) {
        e();
      }
    });
  };
  t.getJson = function (t) {
    return i[t];
  };
  t.getJsonCnt = function (t) {
    return i[t].length;
  };
  t.snakeSkins = "snakeSkins";
  (function (t) {
    t[t.Index = 0] = "Index";
    t[t.Order = 1] = "Order";
    t[t.Name = 2] = "Name";
    t[t.Name_en = 3] = "Name_en";
    t[t.Type = 4] = "Type";
    t[t.NoBody = 5] = "NoBody";
    t[t.NoTail = 6] = "NoTail";
    t[t.BodyPieces = 7] = "BodyPieces";
    t[t.HeadHeight = 8] = "HeadHeight";
    t[t.PriceType = 9] = "PriceType";
    t[t.PriceValue = 10] = "PriceValue";
    t[t.Useable = 11] = "Useable";
  })(t.SnakeSkinsData || (t.SnakeSkinsData = {}));
  t.getJson_snakeSkin = function (e, o) {
    return i[t.snakeSkins][e][o];
  };
  t.HoleLvs = "holeLvs";
  (function (t) {
    t[t.LvIdx = 0] = "LvIdx";
    t[t.LenMax = 1] = "LenMax";
    t[t.HpTotal = 2] = "HpTotal";
    t[t.Cnt = 3] = "Cnt";
    t[t.SplitCnt = 4] = "SplitCnt";
    t[t.SplitTime = 5] = "SplitTime";
    t[t.FogSpeed = 6] = "FogSpeed";
    t[t.FogDamage = 7] = "FogDamage";
    t[t.FogSpace = 8] = "FogSpace";
    t[t.FogSpaceSub = 9] = "FogSpaceSub";
    t[t.GrowRate = 10] = "GrowRate";
    t[t.EnemyCnt = 11] = "EnemyCnt";
    t[t.RwdType = 12] = "RwdType";
    t[t.RwdVal = 13] = "RwdVal";
    t[t.Player = 14] = "Player";
    t[t.BestTime = 15] = "BestTime";
  })(t.HoleLvsData || (t.HoleLvsData = {}));
  t.getJson_HoleLv = function (e) {
    return i[t.HoleLvs][e];
  };
  t.NameSnakes = "name_snake";
  (function (t) {
    t[t.Index = 0] = "Index";
    t[t.Name = 1] = "Name";
    t[t.Name_en = 2] = "Name_en";
  })(e = t.NameSnakesData || (t.NameSnakesData = {}));
  t.getJson_nameSnake = function (o) {
    return i[t.NameSnakes][o][e.Name];
  };
  t.getJson_nameSnake_en = function (o) {
    return i[t.NameSnakes][o][e.Name_en];
  };
  t.getJson_nameSnakeCnt = function () {
    return i[t.NameSnakes].length;
  };
  t.Dailys = "daily";
  (function (t) {
    t[t.Index = 0] = "Index";
    t[t.Title = 1] = "Title";
    t[t.Deco = 2] = "Deco";
    t[t.Deco_en = 3] = "Deco_en";
    t[t.Target = 4] = "Target";
    t[t.RwdType = 5] = "RwdType";
    t[t.RwdValue = 6] = "RwdValue";
  })(t.DailysData || (t.DailysData = {}));
  t.getJson_daily = function (e) {
    return i[t.Dailys][e];
  };
  t.Navigates = "navigate";
  (function (t) {
    t[t.Index = 0] = "Index";
    t[t.Icon = 1] = "Icon";
    t[t.Name = 2] = "Name";
    t[t.AppId = 3] = "AppId";
    t[t.Address = 4] = "Address";
  })(t.NavigatesData || (t.NavigatesData = {}));
  t.getJson_Navigate = function (e, o) {
    return i[t.Navigates][e][o];
  };
  t.load_images = function (t, e) {
    cc.resources.loadDir("images", cc.SpriteFrame, function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, i) {
      if (t) {
        cc.log("err = ", t);
      }
      for (var n = 0; n < i.length; n++) {
        var a = i[n];
        o[a.name] = a;
      }
      if (e) {
        e();
      }
    });
  };
  t.load_atlas = function (t, e) {
    cc.resources.loadDir("atlas", cc.SpriteAtlas, function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, i) {
      var n;
      if (t) {
        cc.log("err = ", t);
      }
      for (var a = 0; a < i.length; a++) {
        n = i[a];
        o[n.name] = n;
      }
      if (e) {
        e();
      }
    });
  };
  t.getImage = function (t) {
    return o[t];
  };
  t.getImage_food = function (t) {
    return o["food_" + t];
  };
  t.getImage_snakeSkin = function (t, e) {
    return o["skin_" + t + "_" + e];
  };
  t.getImage_snakeSkillIcon = function (t) {
    return o["skillIcon_" + t];
  };
  t.getImage_snakeSkinName = function (t, e, i) {
    return o["skinNames.plist"].getSpriteFrame("skinName_" + t + "_" + e + "_" + i);
  };
  t.getImage_killHead = function (t) {
    return o["kill_h" + t];
  };
  t.getImage_MatchingHead = function (t) {
    return o["head_icon_" + t];
  };
  t.load_prefabs = function (t, e) {
    cc.resources.loadDir("prefabs", cc.Prefab, function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, i) {
      if (t) {
        cc.log("err = ", t);
      }
      for (var o = 0; o < i.length; o++) {
        var a = i[o];
        n[a.name] = i[o];
      }
      if (e) {
        e();
      }
    });
  };
  t.getPrefab = function (t) {
    return n[t];
  };
  t.load_dbAnims = function (t, e) {
    cc.resources.loadDir("dbAnims", function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, i) {
      if (t) {
        cc.log("err = ", t);
      }
      for (var o = 0; o < i.length; o++) {
        ;
      }
      if (e) {
        e();
      }
    });
  };
  t.load_musics = function (t, e) {
    cc.resources.loadDir("musics", cc.AudioClip, function (e, i) {
      if (t) {
        t(e / i);
      }
    }, function (t, i) {
      if (t) {
        cc.log("err = ", t);
      }
      for (var o = 0; o < i.length; o++) {
        var n = i[o];
        a[n.name] = i[o];
      }
      if (e) {
        e();
      }
    });
  };
  t.getMusic = function (t) {
    return a[t];
  };
})(o.DRes || (o.DRes = {}));