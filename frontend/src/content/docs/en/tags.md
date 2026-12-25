---
title: Tags
description: Tagging files, managing categories, readings, aliases, and parent tags, and the tag list in the sidebar.
---

# Tags

Tags can have a reading and aliases, so "Mt. Fuji", "Fujisan", and "富士山" all find the same tag. You can sort tags into categories and nest them under parent tags.

## Tagging files

1. Select files. Select several to tag them all at once.
2. Type in **Add tags...** in the detail pane. Tags whose name, reading, or alias matches are suggested; choose one to add it.
3. If you enter a name that does not exist yet, **Create new tag** opens. Fill in the reading, category, description, and tag aliases, then create it. You can create a new category right there too.

Right-click a tag in the detail pane to **Copy tag name**, **Open Tag Manager**, or **Remove tag**.

::: figure docs-tag-input
alt: Tag suggestions in the tag box of the detail pane
:::

## Tag list in the sidebar

- The **Tags** tab in the left pane lists your tags. Sort them by usage count or name, filter them by name, or jump to a category.
- Select a tag to show its files. <kbd>Ctrl</kbd>+click adds the tag to the current search with AND.
- Drop files onto a tag to tag them.

## Tag Manager

Organize tags in **Menu** &gt; **Tag Manager**.

::: figure docs-tag-manager
alt: 'The Tag Manager window: categories on the left, the tag list in the middle, and the selected tag on the right'
items:
  - Tag categories
  - Tag list (a parent in another category is shown above the tag)
  - Tag name and reading
  - Parent tag
  - Tag aliases
:::

| Field              | Description                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| **Tag categories** | Groups such as "People" or "Places". When you delete a category, its tags move to "No category" |
| **Tag name**       | Each tag needs a unique name                                                                    |
| **Reading**        | How the name is read. You can search by it                                                      |
| **Parent tag**     | See "Parent tags" below                                                                         |
| **Description**    | A note                                                                                          |
| **Tag aliases**    | Other names, each with an optional reading. You can search by them                              |

**Delete tag** removes the tag from every file. This cannot be undone.

## Parent tags

Nest tags, for example "Cat" and "Dog" under "Animal". Searching or filtering by the parent also finds files tagged with its children.

- In the Tag Manager list, drag a tag onto another tag to make it a child. Drop it on an empty area to remove its parent.
- You can also search for and pick a tag in the **Parent tag** field.
- When you delete a tag that has children, they move up to the deleted tag's parent.
