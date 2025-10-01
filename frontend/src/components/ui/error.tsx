export function ErrorToast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-destructive text-destructive-foreground px-4 py-2 text-sm shadow">
      {message}
    </div>
  );
}
