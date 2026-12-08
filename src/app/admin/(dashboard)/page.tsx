import { redirect } from 'next/navigation';

// The admin's front door: the Community overview, which leads with what's waiting for a
// decision across every event and links to each queue. It used to land on DevFest talk
// proposals, which sit idle for most of the year.
export default function AdminHomePage() {
  redirect('/admin/analytics');
}
