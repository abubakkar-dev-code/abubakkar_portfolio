import { NextFunction, Request, Response } from "express";
import ApiError from "../utils/api-error.js";
import Contact from "../models/contact.module.js";
import ApiResponse from "../utils/api-response.js";
import { z } from "zod";
import { emailContactMessage } from "../services/contact-mail.service.js";

const contactMessageSchema = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.email().max(254),
  phone: z.string().trim().max(32).regex(/^\+?[0-9 ().-]+$/)
    .refine((phone) => /^\d{7,15}$/.test(phone.replace(/\D/g, ""))),
  message: z.string().trim().min(1).max(5000),
});

export const sendContact = async (req: Request, res: Response, next: NextFunction) => {
  const parsed = contactMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, "Enter a name, valid email and phone number, and a message up to 5,000 characters."));
  }

  try {
    await emailContactMessage(parsed.data);
    return res.status(200).json(new ApiResponse("Your message was sent.", null));
  } catch (error) {
    console.error("Portfolio contact email failed", error instanceof Error ? error.name : "Unknown error");
    return next(new ApiError(503, "Your message could not be sent. Please try again."));
  }
};

export const createContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, contact,message} = req.body;
    if (!name || !email || !contact ||!message) {
      throw new ApiError(400, "Please provide all the fields");
    }
    const existingAddress = await Contact.findOne({ name });
    if (existingAddress) {
      throw new ApiError(400, "Address is already exist,try to update instead");
    }
    const newAddress = await Contact.create({
      name,
      email,
      contact,
      message
    });
    return res
      .status(201)
      .json(new ApiResponse("Address is created successfully", newAddress));
  } catch (error) {
    next(error);
  }
};
export const getContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const contact = await Contact.find();
    if (!contact) {
      throw new ApiError(404, "Contact is not found");
    }
    return res
      .status(200)
      .json(new ApiResponse("Address is fetched successfully", contact));
  } catch (error) {
    next(error);
  }
};
export const updateContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { contactId } = req.params;
    const { name, email, contact,message
    } = req.body;
    if (!name && !email && !contact &&!message) {
      throw new ApiError(400, "please provide the required fields");
    }
    const existingContact = await Contact.findByIdAndUpdate(contactId, {
      name,
      email,
      contact,
      message
    });
    if (!existingContact) {
      throw new ApiError(404, "contact not found");
    }
    return res
      .status(200)
      .json(new ApiResponse("Contact updated successfully", existingContact));
  } catch (error) {
    next(error);
  }
};
export const deleteContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { contactId } = req.params;
    const existingContact = await Contact.findByIdAndDelete(contactId);
    if (!existingContact) {
      throw new ApiError(404, "contact not found");
    }
    return res
      .status(200)
      .json(new ApiResponse("Contact deleted successfully", existingContact));
  } catch (error) {
    next(error);
  }
};
