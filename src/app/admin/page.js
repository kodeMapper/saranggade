import { redirect } from 'next/navigation';

// /admin has no UI of its own; the middleware has already authenticated
// the request by the time this runs, so send it to the manual entry form.
export default function AdminIndex() {
    redirect('/admin/manage');
}
