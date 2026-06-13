<script setup>
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup';
import * as yup from 'yup';
import { useRouter, useRoute } from 'vue-router';
import { onMounted, ref } from 'vue';

import { BlogService } from '../../services/blog.service.js';
import { CategoryService } from '../../services/category.service.js';
import Image from '../../components/Image.vue';
import Editor from '../../components/Editor.vue';

const blogService = new BlogService();
const categoryService = new CategoryService();
const categoryList = ref([]);

const route = useRoute();
const router = useRouter();
const blogId = route.params.id;

const { errors, defineField, meta } = useForm({
    validationSchema: toTypedSchema(
        yup.object({
            title: yup.string().required('Vui long nhap tieu de'),
            content: yup.string().required('Vui long nhap noi dung').min(6, 'It nhat 6 ky tu'),
            image: yup.string().required('Vui long nhap hinh anh'),
            category: yup.string().required('Vui long chon danh muc'),
            author: yup.string().required('Vui long chon tac gia'),
        }),
    ),
});

const [title] = defineField('title');
const [content] = defineField('content');
const [image] = defineField('image');
const [category] = defineField('category');
const [author] = defineField('author');

const getContent = (payload) => {
    content.value = payload;
};

const getUrlImg = (payload) => {
    image.value = payload.url;
};

const getCategoryList = async () => {
    const result = await categoryService.list();
    if (result.status === 200) {
        categoryList.value = result.data;
    }
};

const getBlogDetail = async () => {
    const result = await blogService.getById(blogId);
    if (result.status === 200) {
        title.value = result.data.title;
        content.value = result.data.content;
        image.value = result.data.image;
        category.value = result.data.category;
        author.value = result.data.author;
    }
};

const update = async () => {
    if (!meta.valid) {
        return;
    }

    const data = {
        title: title.value,
        content: content.value,
        image: image.value,
        category: category.value,
        author: author.value,
    };

    const result = await blogService.update(blogId, data);
    if (result.status === 200) {
        router.push('/blog-list');
    }
};

onMounted(() => {
    getCategoryList();
    getBlogDetail();
});
</script>

<template>
    <div class="container mt-5">
        <div class="card">
            <div class="card-body">
                <form>
                    <h3 class="text-success text-center">Cap nhat bài viết</h3>
                    <div class="mb-3">
                        <label for="title" class="form-label">Tiêu đề</label>
                        <input type="text" v-model="title" class="form-control" id="title"
                            placeholder="Vui long nhap tieu de">
                        <small class="text-danger">{{ errors.title }}</small>
                    </div>
                    <div class="mb-3">
                        <label for="content" class="form-label">Nội dung</label>
                        <Editor @submitData="getContent"></Editor>
                        <small class="text-danger">{{ errors.content }}</small>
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
                        <label for="author" class="form-label">Tác giả</label>
                        <select class="form-select" id="author" v-model="author">
                            <option value="" disabled>Chọn tác giả</option>
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                        </select>
                        <small class="text-danger">{{ errors.author }}</small>
                    </div>
                    <div class="mb-3">
                        <button type="button" :disabled="!meta.valid" class="btn btn-outline-warning me-2" @click="update()">Cap nhat</button>
                        <RouterLink to="/blog-list" class="btn btn-outline-secondary">Quay Lai</RouterLink>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
