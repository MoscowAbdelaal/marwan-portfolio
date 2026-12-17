import { MoscowRunner } from "@/components/Loading";

export default function Loading() {
  return (
    <div className="page-loader" role="status">
      <div className="ghost-layout" aria-hidden="true">
        <div><i/><i/><i/><i/></div>
        <i/>
        <i/><i/>
      </div>
      <div className="loader-sign"><MoscowRunner/>Loading…</div>
    </div>
  );
}
