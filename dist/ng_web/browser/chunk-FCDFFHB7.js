import {
  Component,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-VV3H4HI4.js";

// src/app/star-rating/star-rating.ts
function StarRating_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "i", 3);
  }
  if (rf & 2) {
    const star_r1 = ctx.$implicit;
    \u0275\u0275classProp("bi-star-fill", star_r1 === "full")("bi-star-half", star_r1 === "half")("bi-star", star_r1 === "empty");
  }
}
function StarRating_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 2);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx_r1.count(), ")");
  }
}
var StarRating = class _StarRating {
  // The average, for example 4.5
  rating = input.required(...ngDevMode ? [{ debugName: "rating" }] : []);
  // The number of reviews, shown in brackets (leave it out to hide it)
  count = input(null, ...ngDevMode ? [{ debugName: "count" }] : []);
  // Five stars: full, half or empty (the rating is rounded to the nearest half)
  stars = computed(() => {
    const value = Math.round(this.rating() * 2) / 2;
    return [1, 2, 3, 4, 5].map((position) => {
      if (value >= position) {
        return "full";
      }
      return value >= position - 0.5 ? "half" : "empty";
    });
  }, ...ngDevMode ? [{ debugName: "stars" }] : []);
  static \u0275fac = function StarRating_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StarRating)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StarRating, selectors: [["app-star-rating"]], inputs: { rating: [1, "rating"], count: [1, "count"] }, decls: 4, vars: 2, consts: [["role", "img", 1, "stars"], [1, "bi", 3, "bi-star-fill", "bi-star-half", "bi-star"], [1, "count"], [1, "bi"]], template: function StarRating_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "span", 0);
      \u0275\u0275repeaterCreate(1, StarRating_For_2_Template, 1, 6, "i", 1, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275conditionalCreate(3, StarRating_Conditional_3_Template, 2, 1, "span", 2);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275attribute("aria-label", ctx.rating() + " out of 5 stars");
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.stars());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.count() !== null ? 3 : -1);
    }
  }, styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  margin-bottom: 0.4rem;\n}\n.stars[_ngcontent-%COMP%] {\n  align-items: center;\n  color: #f59e0b;\n  display: inline-flex;\n  font-size: 0.9rem;\n  gap: 0.1rem;\n}\n.count[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 0.78rem;\n  margin-left: 0.35rem;\n}\n/*# sourceMappingURL=star-rating.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StarRating, [{
    type: Component,
    args: [{ selector: "app-star-rating", imports: [], template: `<span class="stars" role="img" [attr.aria-label]="rating() + ' out of 5 stars'">\r
  @for (star of stars(); track $index) {\r
    <i\r
      class="bi"\r
      [class.bi-star-fill]="star === 'full'"\r
      [class.bi-star-half]="star === 'half'"\r
      [class.bi-star]="star === 'empty'"\r
    ></i>\r
  }\r
  @if (count() !== null) {\r
    <span class="count">({{ count() }})</span>\r
  }\r
</span>`, styles: ["/* src/app/star-rating/star-rating.css */\n:host {\n  display: block;\n  margin-bottom: 0.4rem;\n}\n.stars {\n  align-items: center;\n  color: #f59e0b;\n  display: inline-flex;\n  font-size: 0.9rem;\n  gap: 0.1rem;\n}\n.count {\n  color: #6b7280;\n  font-size: 0.78rem;\n  margin-left: 0.35rem;\n}\n/*# sourceMappingURL=star-rating.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StarRating, { className: "StarRating", filePath: "src/app/star-rating/star-rating.ts", lineNumber: 9 });
})();

export {
  StarRating
};
//# sourceMappingURL=chunk-FCDFFHB7.js.map
