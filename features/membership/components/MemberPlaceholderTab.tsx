/** A detail tab whose data source ships in a later milestone. */
export function MemberPlaceholderTab({ title, milestone }: { title: string; milestone: string }) {
  return (
    <section className="rounded-xl border border-dashed border-input bg-secondary/60 p-8 text-center">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-sm text-foreground/70">
        ส่วนนี้จะเปิดใช้งานเมื่อพัฒนา {milestone} เสร็จ ข้อมูลจะถูกดึงจาก backend ตามปกติ
      </p>
    </section>
  );
}
