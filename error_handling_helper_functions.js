// TODO: Create a function that validates user input
function validateUserInput(input, requirements = {}) {
    try {
        if (input === undefined || input === null) {
            throw new Error("Input cannot be null or undefined.");
        }
        if (requirements.type && typeof input !== requirements.type) {
            throw new TypeError(`Input must be of type ${requirements.type}`);
        }
        if (requirements.type === 'string' && requirements.minLength && input.length < requirements.minLength) {
            throw new RangeError(`String must be at least ${requirements.minLength} characters.`);
        }
        if (requirements.type === 'number' && requirements.min != null && input < requirements.min) {
            throw new RangeError(`Number must be at least ${requirements.min}.`);
        }
        return true;
    } catch (error) {
        return error.message;
    }
}

// TODO: Create a function that demonstrates multiple error types
function errorDemonstrator(value) {
    try {
        if (typeof value === 'undefined') {
            throw new ReferenceError("Value is undefined (ReferenceError thrown).");
        }
        if (typeof value === 'string' && value === "") {
            throw new Error("String cannot be empty (Generic Error thrown).");
        }
        if (typeof value === 'number' && isNaN(value)) {
            throw new TypeError("That's not a valid number (TypeError thrown).");
        }
        if (typeof value === 'object' && value === null) {
            throw new RangeError("Null is not allowed here (RangeError thrown).");
        }
        return "Congratulations, you passed!";
    } catch (err) {
        return `${err.name}: ${err.message}`;
    }
}

// TODO: Create a collection of helper functions for string manipulation
const StringHelpers = {
    capitalize(str) {
        if (typeof str !== 'string') throw new TypeError("capitalize expects a string");
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    reverse(str) {
        if (typeof str !== 'string') throw new TypeError("reverse expects a string");
        return str.split('').reverse().join('');
    },
    isPalindrome(str) {
        if (typeof str !== 'string') throw new TypeError("isPalindrome expects a string");
        const cleaned = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
        return cleaned === cleaned.split('').reverse().join('');
    },
    truncate(str, length) {
        if (typeof str !== 'string') throw new TypeError("truncate expects a string");
        if (str.length <= length) return str;
        return str.slice(0, length) + '...';
    }
};

// TODO: Create helper functions for array operations
const ArrayHelpers = {
    max(arr) {
        if (!Array.isArray(arr)) throw new TypeError("max expects an array");
        if (arr.length === 0) throw new RangeError("max expects a non-empty array");
        return Math.max(...arr);
    },
    min(arr) {
        if (!Array.isArray(arr)) throw new TypeError("min expects an array");
        if (arr.length === 0) throw new RangeError("min expects a non-empty array");
        return Math.min(...arr);
    },
    average(arr) {
        if (!Array.isArray(arr)) throw new TypeError("average expects an array");
        if (arr.length === 0) throw new RangeError("average expects a non-empty array");
        return arr.reduce((a, b) => a + b, 0) / arr.length;
    },
    unique(arr) {
        if (!Array.isArray(arr)) throw new TypeError("unique expects an array");
        return Array.from(new Set(arr));
    },
    chunk(arr, chunkSize) {
        if (!Array.isArray(arr)) throw new TypeError("chunk expects an array");
        if (typeof chunkSize !== 'number' || chunkSize <= 0) throw new Error("chunkSize must be a positive number");
        let result = [];
        for (let i = 0; i < arr.length; i += chunkSize) {
            result.push(arr.slice(i, i + chunkSize));
        }
        return result;
    }
};

//Building Blocks to execute code (uncomment)
//console.log(validateUserInput('Hi', {type: 'string', minLength: 3}));
//console.log(errorDemonstrator());
//console.log(errorDemonstrator(""));
//console.log(errorDemonstrator(NaN));
//console.log(errorDemonstrator(null));
//console.log(errorDemonstrator("hello"));
//console.log(StringHelpers.capitalize('hello'));
//console.log(StringHelpers.reverse('abc'));
//console.log(StringHelpers.isPalindrome('racecar'));
//console.log(StringHelpers.truncate('hello world', 5));
//console.log(ArrayHelpers.max([1,2,3,4]));
//console.log(ArrayHelpers.min([1,2,3,4]));
//console.log(ArrayHelpers.average([1,2,3]));
//console.log(ArrayHelpers.unique([1,1,2,3,2]));
//console.log(ArrayHelpers.chunk([1,2,3,4,5], 2));
