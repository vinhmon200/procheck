<script setup>
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup';
import * as yup from 'yup';
import { useRouter } from 'vue-router';
import { onMounted, ref } from 'vue';

import { ProductService } from '../../services/product.service.js';
import { CategoryService } from '../../services/category.service.js';
import Image from '../../components/Image.vue';
import Editor from '../../components/Editor.vue';

const router = useRouter();
const productService = new ProductService();
const categoryService = new CategoryService();
const categoryList = ref([]);

const { errors, defineField, meta } = useForm({
    validationSchema: toTypedSchema(
        yup.object({
            name: yup.string().required('Vui lòng nhập tên sản phẩm'),
            price: yup.number().typeError('Giá phải là số').positive('Giá phải lớn hơn 0').required('Vui lòng nhập giá'),
            description: yup.string().required('Vui lòng nhập mô tả').min(6, 'Ít nhất 6 ký tự'),
            image: yup.string().required('Vui lòng chọn ảnh sản phẩm'),
            category: yup.string().required('Vui lòng chọn danh mục'),
        }),
    ),
});

const [name] = defineField('name');
const [price] = defineField('price');
const [description] = defineField('description');
const [image] = defineField('image');
const [category] = defineField('category');

const getContent = (payload) => {
    description.value = payload;
};

const getUrlImg = (payload) => {
    image.value = payload.url;
};

const getCategories = async () => {
    const result = await categoryService.list();
    if (result.status === 200) {
        categoryList.value = result.data;
    }
};

const create = async () => {
    if (!meta.valid) {
        return;
    }

    const data = {
        name: name.value,
        price: price.value,
        description: description.value,
        image: image.value,
        category: category.value,
    };

    const result = await productService.create(data);
    if (result.status === 201) {
        router.push('/product-list');
    }
};

onMounted(() => {
    getCategories();
});
</script>

<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-body">
                <form>
                    <h3 class="text-success text-center">Thêm mới sản phẩm</h3>
                    <div class="mb-3">
                        <label for="name" class="form-label">Tên sản phẩm</label>
                        <input type="text" v-model="name" class="form-control" id="name" placeholder="Nhập tên sản phẩm">
                        <small class="text-danger">{{ errors.name }}</small>
                    </div>
                    <div class="mb-3">
                        <label for="price" class="form-label">Giá</label>
                        <input type="text" v-model="price" class="form-control" id="price" placeholder="Nhập giá sản phẩm">
                        <small class="text-danger">{{ errors.price }}</small>
                    </div>
                    <div class="mb-3">
                        <label for="description" class="form-label">Mô tả</label>
                        <Editor @submitData="getContent"></Editor>
                        <small class="text-danger">{{ errors.description }}</small>
                    </div>
                    <div class="mb-3">
                        <label for="image" class="form-label">Hình ảnh</label>
                        <Image @submitData="getUrlImg"></Image>
                        <small class="text-danger">{{ errors.image }}</small>
                    </div>
                    <div class="mb-3">
                        <label for="category" class="form-label">Danh mục</label>
                        <select class="form-select" id="category" v-model="category">
                            <option value="" disabled>Chọn danh mục</option>
                            <option v-for="item in categoryList" :key="item.id" :value="item.id">{{ item.name }}</option>
                        </select>
                        <small class="text-danger">{{ errors.category }}</small>
                    </div>
                    <div class="mb-3">
                        <button type="button" :disabled="!meta.valid" class="btn btn-outline-success me-2" @click="create()">Thêm</button>
                        <RouterLink to="/product-list" class="btn btn-outline-secondary">Quay lại</RouterLink>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
