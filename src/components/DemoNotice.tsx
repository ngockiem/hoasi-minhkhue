export function DemoNotice() {
  return (
    <div className="demo-notice" role="note">
      <div className="demo-notice-inner">
        <img
          src="/images/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          className="demo-notice-logo"
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <strong>NK làm web</strong>.
        </span>
      </div>
    </div>
  );
}
