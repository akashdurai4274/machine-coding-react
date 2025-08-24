"use client"
import PaginationComponent from '@/components/pagination/pagination-component';
import { useGetProducts } from '@/hooks/pagination/useGetProducts';
import React, { useState } from 'react'

const Pagination = () => {

    const [page, setPage] = useState(1);
    const { data: productsData, isLoading } = useGetProducts({ limit: 10, skip: (page - 1) * 10 });
    const products = productsData?.products
    const totalProducts = productsData?.total;
    console.log(page);
    console.log(products);

    return (
        <div>
            <div className="text-center text-4xl">Products</div>
            <div className="m-20 p-0 grid grid-cols-3 gap-20">
                {products?.length > 0 && products?.map((product: Product) => (
                    <div className="h-[250px] truncate p-10  bg-gray-200 text-center rounded-lg cursor-pointer" key={product.id}>
                        <span><img className="w-[100%] h-[95%] object-cover mb-3" src={product.thumbnail} alt={product.title} /></span>
                        <span>{product.title}</span>
                    </div>
                ))}
            </div>
            <PaginationComponent products={products} setPage={setPage} page={page} isLoading={isLoading} total={totalProducts} />
        </div>
    )
}

export default Pagination