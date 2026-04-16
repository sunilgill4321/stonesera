import BlogGrid from '../components/BlogGrid';

const Blog = () => {
    return (
        <>
            <section className="bg-surface-light border-b border-subtle pt-32 pb-20 mt-16 text-center">
                <div className="container mx-auto px-6 max-w-[1200px]">
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="h-[2px] w-12 bg-primary-dark"></div>
                        <h1 className="text-xl md:text-2xl font-sans font-medium text-primary-dark tracking-wide uppercase">Industry Insights</h1>
                        <div className="h-[2px] w-12 bg-primary-dark"></div>
                    </div>
                </div>
            </section>
            
            <BlogGrid />
        </>
    );
};

export default Blog;
