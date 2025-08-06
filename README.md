# Node Intro

[**Optional Resource**](https://lessons.springboard.com/Node-js-Exploring-Further-da015fbd1d774cdba8e75143b5eb030a)  
This is not a part of the required curriculum but is meant as an additional source of information and exercise to reinforce the fundamentals.  
If you feel comfortable with core Node.js concepts, feel free to skip it. Otherwise, refer to this handout to explore Node.js further.

📦 [Download exercise](https://curric.springboard.com/software-engineering-career-track/default/exercises/node-files.zip)

In this exercise, you will practice working with **Node.js**, **NPM**, and the **file system API**.

You’ll be building a program similar to the standard UNIX utility, [cat 🐈](http://www.linfo.org/cat.html).

---

## Step 0

- Run `npm init` to create a Node project inside the project folder.
- Create a Git repository in your project folder.
- Add `node_modules` to a `.gitignore` file.

---

## Step 1

In `step1.js`, write a function called `cat`.

- It should take one argument: `path`.
- It should read the file at that path and print the file’s contents.
- Use command-line arguments to specify the file path.

Example usage:

```bash
$ node step1.js one.txt
This is file one.
