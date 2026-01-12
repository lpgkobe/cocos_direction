import {
  _decorator,
  Component,
  EventTouch,
  Vec2,
  UITransform,
  Input,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("direction")
export class direction extends Component {
  private touchStartPos: Vec2 = new Vec2(0, 0);
  private touchEndPos: Vec2 = new Vec2(0, 0);
  private minSwipeDistance: number = 50;

  protected onLoad(): void {
    // 确保节点可以接收触摸事件
    this.node.active = true;
    const uiTransform = this.node.addComponent(UITransform);
    uiTransform.setContentSize(1280, 720); // 设置为全屏大小
  }

  start(): void {
    // 直接在当前节点上添加触摸事件监听
    this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.node.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.on(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    console.log("Direction swipe gesture detection initialized");
  }

  onDestroy(): void {
    // 移除触摸事件监听
    this.node.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.node.off(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.off(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
  }

  private onTouchStart(event: EventTouch): void {
    this.touchStartPos.set(event.getUILocation());
    console.log("Touch started at:", this.touchStartPos);
  }

  private onTouchMove(event: EventTouch): void {
    this.touchEndPos.set(event.getUILocation());
  }

  private onTouchEnd(event: EventTouch): void {
    this.touchEndPos.set(event.getUILocation());
    this.detectSwipeDirection();
  }

  private onTouchCancel(event: EventTouch): void {
    this.touchStartPos.set(0, 0);
    this.touchEndPos.set(0, 0);
  }

  private detectSwipeDirection(): void {
    const deltaX = this.touchEndPos.x - this.touchStartPos.x;
    const deltaY = this.touchEndPos.y - this.touchStartPos.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < this.minSwipeDistance) {
      console.log("Swipe distance too short, ignoring");
      return;
    }

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        this.onSwipeRight();
      } else {
        this.onSwipeLeft();
      }
    } else {
      if (deltaY > 0) {
        this.onSwipeUp();
      } else {
        this.onSwipeDown();
      }
    }

    this.touchStartPos.set(0, 0);
    this.touchEndPos.set(0, 0);
  }

  private onSwipeUp(): void {
    console.log("Swipe Up detected");
  }

  private onSwipeDown(): void {
    console.log("Swipe Down detected");
  }

  private onSwipeLeft(): void {
    console.log("Swipe Left detected");
  }

  private onSwipeRight(): void {
    console.log("Swipe Right detected");
  }

  update(deltaTime: number): void {}
}
