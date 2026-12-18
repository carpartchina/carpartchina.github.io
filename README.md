# CARPART CHINA 独立站

这是一个可直接部署到 GitHub Pages 的静态产品展示站，入口文件为 `index.html`。

## 发布到 `carpartchina.github.io`

GitHub Pages 从 `main` 分支的根目录发布。将修改提交到 `main` 后，等待部署完成再刷新网站。

## 更新网站

- 在 `index.html` 和 `ru/index.html` 中同步更新英语和俄语内容。
- 联系二维码保存在 `assets/`。

## 上新产品

1. 将产品实拍图上传到 `assets/products/`，在 `image` 中填写以 `/assets/products/` 开头的路径。
2. 在根目录的 `products.json` 中添加产品。下面是字段格式，发布前填入实际产品资料。可省略 `oe`、`image` 和双语 `description`。
3. 将新产品放在列表开头。部署完成后，英俄页面会从同一份目录读取商品，按列表顺序展示。

品牌筛选读取 `brand`，车型筛选读取 `models`。适配多个车型时，在数组里逐项填写并保持同一车型的拼写一致。`fitment` 可继续填写具体年份和版本。缺少 `models` 的旧商品仍可按品牌浏览。

```json
[
  {
    "brand": "Changan",
    "models": ["CS75 Plus", "UNI-K"],
    "oe": "实际原厂件号",
    "image": "/assets/products/your-photo.jpg",
    "en": {
      "name": "Product name",
      "fitment": "Supported models and model years",
      "description": "Product description"
    },
    "ru": {
      "name": "Название детали",
      "fitment": "Подходящие модели и годы выпуска",
      "description": "Описание детали"
    }
  }
]
```
