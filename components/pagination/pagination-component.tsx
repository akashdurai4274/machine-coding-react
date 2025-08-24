import React from 'react'
import PageLoader from '../ui/loader';
type PaginationProps = {
    products: ProductArray;
    setPage: (data: number) => void;
    page: number;
    isLoading: boolean;
    total: number;
}
const PaginationComponent = ({ products, setPage, page, isLoading, total }: PaginationProps) => {

    const handlePageClick = (selectedPage: number) => {
        console.log("triggered", selectedPage);
        if (selectedPage >= 1 && selectedPage <= totalPages && selectedPage !== page) {
            setPage(+selectedPage)
        }
        console.log(page);
    }
    if (isLoading) {
        return <PageLoader />
    }

    const totalPages = Math.ceil(total / 10);

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= 7) {
            // If total pages small → show all
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            // Always show first
            pages.push(1);

            if (page > 3) pages.push("...");

            // Window around current page
            for (let i = page - 1; i <= page + 1; i++) {
                if (i > 1 && i < totalPages) {
                    pages.push(i);
                }
            }

            if (page < totalPages - 2) pages.push("...");

            // Always show last
            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <div className="flex overflow-auto mx-52">
            {products.length > 0 &&
                <div className=" m-10 ">
                    <span className={`buttons ${page <= 1 ? " pointer-events-none opacity-40" : ""}`} onClick={() => handlePageClick(1)}>&lt;&lt;</span>
                    <span className={`buttons ${page <= 1 ? " pointer-events-none opacity-40" : ""}`} onClick={() => handlePageClick(page - 1)}>&lt;</span>
                    {/*  {[...Array(Math.ceil(total / 10))].map((_, i) => {
                        return <span className={`buttons ${page === i + 1 ? " bg-sky-500 text-white" : ""}`} onClick={() => handlePageClick(i + 1)} key={i}>{i + 1}</span>
                    })} */}

                    {
                        getPageNumbers().map((p, i) =>
                            p === "..." ? (
                                <span key={i} className='buttons opacity-50 cursor-default'>...</span>
                            ) : (
                                <span key={i} className={`buttons ${page === p ? "bg-sky-500 text-white" : ""}`}
                                    onClick={() => handlePageClick(p as number)}>{p}</span>
                            ))
                    }
                    <span className={`buttons ${page >= totalPages ? " pointer-events-none opacity-40" : ""}`} onClick={() => handlePageClick(page + 1)}>&gt;</span>
                    <span className={`buttons ${page >= totalPages ? " pointer-events-none opacity-40" : ""}`} onClick={() => handlePageClick(totalPages)}>&gt;&gt;</span>
                </div>
            }
        </div>
    )
}

export default PaginationComponent