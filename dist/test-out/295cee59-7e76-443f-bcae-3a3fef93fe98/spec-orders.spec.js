import {
  Orders,
  init_orders
} from "./chunk-YMIPRLBB.js";
import {
  TestBed,
  init_testing
} from "./chunk-MI7GFPU4.js";
import "./chunk-GGB23XMG.js";
import "./chunk-KQMRQCMN.js";
import "./chunk-ZMY5RSCM.js";
import "./chunk-YM5LHGCA.js";
import "./chunk-QY2HZ3DS.js";
import "./chunk-ZHB7FYOT.js";
import {
  __async,
  __commonJS
} from "./chunk-FWMZPJRE.js";

// src/app/orders/orders.spec.ts
var require_orders_spec = __commonJS({
  "src/app/orders/orders.spec.ts"(exports) {
    init_testing();
    init_orders();
    describe("Orders", () => {
      let component;
      let fixture;
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [Orders]
        }).compileComponents();
        fixture = TestBed.createComponent(Orders);
        component = fixture.componentInstance;
        fixture.detectChanges();
      }));
      it("should create", () => {
        expect(component).toBeTruthy();
      });
    });
  }
});
export default require_orders_spec();
//# sourceMappingURL=spec-orders.spec.js.map
