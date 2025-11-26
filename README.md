# Self Task: Custom slider (version 1)
- In this repository I have created a custom slider where we can view the value at top
- To change the minimum and maximum values, update the following attributes in the HTML inside the `div.rangeInp` element:
```
data-min = "Your_min_value"
data-max = "Your_max_value"
```
- To update the slider track color, modify the --bg-track variable inside the :root section of the CSS file.
- All the custom logic is present in the `script.js` file
  
## Task Completion Image
![version1](ss/version1.png)

## Summary
- This is version 1 of the project and can be improved further with features like step-based movement. Future versions may include a double-thumb slider.
- This version works on mobile as well, thanks to the use of pointer events.