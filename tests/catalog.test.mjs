import test from "node:test";import assert from "node:assert/strict";import {courses,journeys,filterCourses} from "../public/catalog.js";
test("26 distinct subjects",()=>{assert.equal(courses.length,26);assert.equal(new Set(courses.map(c=>c.id)).size,26)});
test("every journey resolves to a subject",()=>assert.ok(journeys.every(j=>j.ids.every(id=>courses.some(c=>c.id===id)))));
test("only playable curriculum is advertised as available",()=>assert.deepEqual(courses.filter(c=>c.available).map(c=>c.id),["python","html","css","javascript","sql"]));
test("case insensitive search",()=>assert.equal(filterCourses("  PYTHON ").length,2));
test("category filter",()=>assert.ok(filterCourses("","Data").every(c=>c.category==="Data")));
test("no false match",()=>assert.deepEqual(filterCourses("nonexistent"),[]));
