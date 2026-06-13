<script setup>
import { onMounted, ref } from 'vue';
import { ProductService } from '../../services/product.service.js';
import { CategoryService } from '../../services/category.service.js';

const productService = new ProductService();
const categoryService = new CategoryService();

const productList = ref([]);
const categoryMap = ref({});

const getData = async () => {
    const [productResult, categoryResult] = await Promise.all([
        productService.list(),
        categoryService.list(),
    ]);

    if (categoryResult.status === 200) {
        categoryMap.value = categoryResult.data.reduce((acc, item) => {
            acc[item.id] = item.name;
            return acc;
        }, {});
    }

    if (productResult.status === 200) {
        productList.value = productResult.data;
    }
};

const deleteProduct = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        return;
    }

    const result = await productService.delete(id);
    if (result.status === 200 || result.status === 204) {
        await getData();
    }
};

onMounted(() => {
    getData();
});
</script>

<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                    <h4 class="text-success mb-0">Danh sách sản phẩm</h4>
                    <RouterLink to="/product-add" class="btn btn-outline-success">Thêm</RouterLink>
                </div>
            </div>
            <div class="card-body">
                <table class="table table-hover align-middle">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Tên sản phẩm</th>
                            <th scope="col">Giá</th>
                            <th scope="col">Ảnh</th>
                            <th scope="col">Danh mục</th>
                            <th scope="col">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="productList.length === 0">
                            <td colspan="6" class="text-center py-4">Chưa có sản phẩm nào.</td>
                        </tr>
                        <tr v-for="(item, index) in productList" :key="item.id">
                            <th scope="row">{{ index + 1 }}</th>
                            <td>{{ item.name }}</td>
                            <td>{{ item.price }}</td>
                            <td>
                                <img :src="item.image" alt="" width="70" class="img-fluid rounded">
                            </td>
                            <td>{{ categoryMap[item.category] || item.category }}</td>
                            <td>
                                <RouterLink :to="{ name: 'product-edit', params: { id: item.id } }" class="btn btn-outline-warning me-2">Sửa</RouterLink>
                                <button class="btn btn-outline-danger" @click="deleteProduct(item.id)">Xóa</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>
