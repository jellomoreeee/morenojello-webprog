function NotFoundPage() {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mx-auto max-w-2xl">
                    <div className="rounded-3xl border-4 border-green-500 bg-white p-8">
                        <h1 className="text-3xl font-bold text-zinc-900">Page Not Found</h1>
                        <p className="mt-3 text-base leading-7 text-zinc-600">
                            The link you followed to get here must be broken....
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default NotFoundPage;