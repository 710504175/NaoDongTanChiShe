var o = exports;
Object.defineProperty(o, "__esModule", {
  value: true
});
o.aw = undefined;
var n = function () {
  function t() {}
  t.Pid_Hero = 0;
  t.Pid_Boss = 1;
  t.Snake_BgCnt = 5;
  return t;
}();
o.default = n;
(function (t) {
  t.test = 0;
  t.testFunc = function (t, e) {
    return "" + t + e;
  };
  (function (t) {
    t[t.Snake_Dragon = 0] = "Snake_Dragon";
    t[t.Snake_Turtle = 1] = "Snake_Turtle";
    t[t.Snake_Eagle = 2] = "Snake_Eagle";
    t[t.Snake_Hole = 3] = "Snake_Hole";
    t[t.Snake_Endless = 4] = "Snake_Endless";
  })(t.Mode || (t.Mode = {}));
  (function (t) {
    t[t.None = 0] = "None";
    t[t.Revive1 = 1] = "Revive1";
    t[t.Revive2 = 2] = "Revive2";
    t[t.Revive3 = 3] = "Revive3";
    t[t.Pass1 = 4] = "Pass1";
    t[t.Pass2 = 5] = "Pass2";
    t[t.Pass3 = 6] = "Pass3";
    t[t.Over1 = 7] = "Over1";
    t[t.Over2 = 8] = "Over2";
    t[t.Over3 = 9] = "Over3";
    t[t.Continue = 10] = "Continue";
    t[t.Replay = 11] = "Replay";
    t[t.Back = 12] = "Back";
    t[t.Menu = 13] = "Menu";
    t[t.Next = 14] = "Next";
  })(t.RunState || (t.RunState = {}));
  (function (t) {
    t[t.Golds = 0] = "Golds";
    t[t.Diamonds = 1] = "Diamonds";
    t[t.COUNT = 2] = "COUNT";
  })(t.Money || (t.Money = {}));
  (function (t) {
    t[t.Invi = 0] = "Invi";
    t[t.Grow = 1] = "Grow";
    t[t.Magnet = 2] = "Magnet";
    t[t.Income_x2 = 3] = "Income_x2";
    t[t.Speed = 4] = "Speed";
    t[t.AvoidDeath = 5] = "AvoidDeath";
    t[t.COUNT = 6] = "COUNT";
  })(t.Item || (t.Item = {}));
  (function (t) {
    t[t.PlayTimes = 0] = "PlayTimes";
    t[t.WatchAds = 1] = "WatchAds";
    t[t.GetGolds = 2] = "GetGolds";
    t[t.GetDiamonds = 3] = "GetDiamonds";
    t[t.COUNT = 4] = "COUNT";
  })(t.Daily || (t.Daily = {}));
  (function (t) {
    t[t.Diamond = 0] = "Diamond";
    t[t.Gold = 1] = "Gold";
    t[t.AvoidDeath = 2] = "AvoidDeath";
    t[t.Skin = 3] = "Skin";
  })(t.GetShow || (t.GetShow = {}));
  (function (t) {
    t[t.Diamond = 0] = "Diamond";
    t[t.Gold = 1] = "Gold";
    t[t.COUNT = 2] = "COUNT";
  })(t.GiftIndex || (t.GiftIndex = {}));
  (function (t) {
    t[t.Nor = 0] = "Nor";
    t[t.Ess = 1] = "Ess";
    t[t.Invi = 2] = "Invi";
    t[t.Grow = 3] = "Grow";
    t[t.Magnet = 4] = "Magnet";
    t[t.Income_x2 = 5] = "Income_x2";
    t[t.Speed = 6] = "Speed";
    t[t.AvoidDeath = 7] = "AvoidDeath";
    t[t.Diamond = 8] = "Diamond";
    t[t.Gold = 9] = "Gold";
    t[t.COUNT = 10] = "COUNT";
  })(t.FoodType || (t.FoodType = {}));
  (function (t) {
    t[t.Born = 0] = "Born";
    t[t.Idle = 1] = "Idle";
    t[t.Move = 2] = "Move";
    t[t.Dead = 3] = "Dead";
  })(t.FoodState || (t.FoodState = {}));
  (function (t) {
    t[t.Nor_Cnt = 20] = "Nor_Cnt";
    t[t.Dragon = 20] = "Dragon";
    t[t.Eagle = 21] = "Eagle";
    t[t.Turtle = 22] = "Turtle";
    t[t.Dragon2 = 23] = "Dragon2";
    t[t.Eagle2 = 24] = "Eagle2";
    t[t.Turtle2 = 25] = "Turtle2";
    t[t.Enemy = 26] = "Enemy";
    t[t.COUNT = 28] = "COUNT";
  })(t.SnakeSkin || (t.SnakeSkin = {}));
  (function (t) {
    t[t.Blust = 0] = "Blust";
    t[t.Blust_CD = 1] = "Blust_CD";
    t[t.Border_warning = 2] = "Border_warning";
    t[t.Angle_change = 3] = "Angle_change";
    t[t.Angle_warning = 4] = "Angle_warning";
    t[t.Lure = 5] = "Lure";
    t[t.Fog_attack_CD = 6] = "Fog_attack_CD";
    t[t.Born = 7] = "Born";
    t[t.Skill_CD = 8] = "Skill_CD";
    t[t.Score_AI = 9] = "Score_AI";
    t[t.COUNT = 10] = "COUNT";
  })(t.SnakeTimer || (t.SnakeTimer = {}));
  (function (t) {
    t[t.Move = 0] = "Move";
    t[t.Dead = 1] = "Dead";
    t[t.Over = 2] = "Over";
  })(t.SnakeState || (t.SnakeState = {}));
  (function (t) {
    t[t.Stand = 0] = "Stand";
    t[t.Hurt = 1] = "Hurt";
    t[t.Move = 2] = "Move";
    t[t.Die = 3] = "Die";
    t[t.Over = 4] = "Over";
  })(t.HoleState || (t.HoleState = {}));
  (function (t) {
    t[t.Normal = 0] = "Normal";
    t[t.Hero = 1] = "Hero";
    t[t.Hole_Main = 2] = "Hole_Main";
    t[t.Hole = 3] = "Hole";
  })(t.MiniMapPoint || (t.MiniMapPoint = {}));
})(o.aw || (o.aw = {}));